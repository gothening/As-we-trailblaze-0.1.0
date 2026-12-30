"""Small Java Edition structure codec. Preserve numeric types when copying block data."""
from __future__ import annotations
import gzip
import io
import struct
from pathlib import Path

NUMBERS = " bhiqfd"
ARRAYS = {7: 1, 11: 3, 12: 4}


class Numeric(int):
    def __new__(cls, value, tag=3):
        obj = super().__new__(cls, value)
        obj.tag = tag
        return obj


class Real(float):
    def __new__(cls, value, tag=6):
        obj = super().__new__(cls, value)
        obj.tag = tag
        return obj


class Values(list):
    def __init__(self, content, child=0, tag=9):
        super().__init__(content)
        self.child = child
        self.tag = tag


def number(fmt, stream):
    return struct.unpack(">" + fmt, stream.read(struct.calcsize(">" + fmt)))[0]


def read_string(stream):
    return stream.read(number("H", stream)).decode("utf8")


def read(tag, stream):
    if 1 <= tag <= 6:
        value = number(NUMBERS[tag], stream)
        return Numeric(value, tag) if tag < 5 else Real(value, tag)
    if tag == 8:
        return read_string(stream)
    if tag == 9 or tag in ARRAYS:
        child = number("B", stream) if tag == 9 else ARRAYS[tag]
        count = number("i", stream)
        if count < 0 or count > 1_000_000:
            raise ValueError(f"Invalid NBT array length {count}")
        return Values((read(child, stream) for _ in range(count)), child, tag)
    if tag == 10:
        out = {}
        while child := number("B", stream):
            name = read_string(stream)
            out[name] = read(child, stream)
        return out
    raise ValueError(f"Unknown tag {tag}")


def load(path: Path):
    data = path.read_bytes()
    if data[:2] == b"\x1f\x8b":
        data = gzip.decompress(data)
    stream = io.BytesIO(data)
    if number("B", stream) != 10:
        raise ValueError(f"{path}: root must be a compound")
    read_string(stream)
    result = read(10, stream)
    if stream.read(1):
        raise ValueError(f"{path}: unexpected trailing data")
    return result


def tag_of(value):
    if hasattr(value, "tag"):
        return value.tag
    return {int: 3, float: 6, str: 8, list: 9, tuple: 9, dict: 10, bool: 1}[type(value)]


def string(value):
    encoded = value.encode()
    return struct.pack(">H", len(encoded)) + encoded


def encode(value):
    tag = tag_of(value)
    if tag <= 6:
        return struct.pack(">" + NUMBERS[tag], value)
    if tag == 8:
        return string(value)
    if tag == 10:
        return b"".join(bytes([tag_of(v)]) + string(k) + encode(v) for k, v in value.items()) + b"\0"
    child = tag_of(value[0]) if value else getattr(value, "child", 0)
    if not all(tag_of(v) == child for v in value):
        raise TypeError("NBT lists must be homogeneous")
    head = bytes([child]) if tag == 9 else b""
    return head + struct.pack(">i", len(value)) + b"".join(map(encode, value))


def dump(structure):
    return gzip.compress(b"\x0a\x00\x00" + encode(structure), compresslevel=9, mtime=0)


def positions(root):
    return {tuple(b["pos"]): (root["palette"][b["state"]], b.get("nbt")) for b in root["blocks"]}


def assemble(size, cells):
    palette, blocks, states = [], [], {}
    for pos in sorted(cells, key=lambda p: (p[1], p[2], p[0])):
        state, nbt = cells[pos]
        if len(pos) != 3 or not all(0 <= v < n for v, n in zip(pos, size)):
            raise ValueError((state, pos, size))
        key = encode(state)
        if key not in states:
            states[key] = len(palette)
            palette.append(state)
        block = dict(pos=list(pos), state=states[key])
        if nbt is not None:
            block["nbt"] = nbt
        blocks.append(block)
    return dict(size=list(size), entities=Values([], 10), blocks=blocks, palette=palette, DataVersion=3955)
