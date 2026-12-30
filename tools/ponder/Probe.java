import java.nio.file.*;
import java.util.ArrayList;
import com.nododiiiii.ponderer.exporter.PonderJsCodec;
import com.nododiiiii.ponderer.scene.*;
/** Run against upstream 1.21.1 scene-model and exporter. Never write into client_scripts. */
public class Probe {
    public static void main(String[] args) throws Exception {
        if (args.length < 2) throw new IllegalArgumentException("Probe <new-output-dir|--audit> <file or tree> ...");
        boolean audit = args[0].equals("--audit");
        var out = Path.of(args[0]);
        if (!audit) {
            if (Files.exists(out)) throw new FileAlreadyExistsException(out.toString());
            Files.createDirectories(out);
        }
        var inputs = new ArrayList<Path>();
        for (int i = 1; i < args.length; i++) {
            var file = Path.of(args[i]);
            if (Files.isDirectory(file)) {
                try (var tree = Files.walk(file)) {
                    tree.filter(p -> p.toString().endsWith(".js")).sorted().forEach(inputs::add);
                }
            } else inputs.add(file);
        }
        int i = 0;
        for (var file: inputs) {
            ++i;
            var name = file.getFileName().toString();
            var scene = name.endsWith(".js") ? PonderJsCodec.parseAnyPonderJsFile(file)
                : SceneCodec.decode(Files.readString(file));
            if (scene == null) { System.out.println(name + "\trejected"); continue; }
            if (audit) {
                System.out.println(file+"\t"+scene.id+"\t"+String.join(",",scene.items)+"\t"+scene.scenes.size()+"\t"+
                    scene.scenes.stream().mapToInt(s -> s.steps.size()).sum());
                continue;
            }
            var dest = out.resolve(i + "-" + name);
            Files.createDirectory(dest);
            var json = SceneCodec.pretty(scene);
            Files.writeString(dest.resolve("import.json"), json);
            var js = PonderJsCodec.buildPonderJsScript(scene, scene.id);
            var bridge = dest.resolve("result.ponderer.js");
            Files.writeString(bridge, js);
            var check = PonderJsCodec.parseAnyPonderJsFile(bridge);
            if (check == null || !SceneCodec.encode(scene).equals(SceneCodec.encode(check)))
                throw new IllegalStateException("Bridge payload mismatch in " + file);
            System.out.println(name+"\t"+scene.id+"\t"+String.join(",",scene.items)+"\t"+scene.scenes.size()+"\t"+
                scene.scenes.stream().mapToInt(s -> s.steps.size()).sum()+"\t"+js.lines().filter(s -> s.contains("UNSUPPORTED")).count());
        }
    }
}
