// JEI client customizations.
// Hide Chisel Modern's 3k+ carving variants; keep the 7 tools so quests/recipes stay discoverable.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const keep = [
        'chisel:auto_chisel',
        'chisel:ball_o_moss',
        'chisel:cloud_in_a_bottle',
        'chisel:diamond_chisel',
        'chisel:hitech_chisel',
        'chisel:iron_chisel',
        'chisel:offset_tool'
    ]
    event.remove(stack => {
        const id = String(stack.id)
        return id.startsWith('chisel:') && keep.indexOf(id) === -1
    })
})

RecipeViewerEvents.removeCategories(event => {
    event.remove('chisel:chiseling')
})
