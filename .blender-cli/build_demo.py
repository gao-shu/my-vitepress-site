from cli_anything.blender.core.scene import create_scene, save_scene, get_scene_info
from cli_anything.blender.core import objects as obj_mod
from cli_anything.blender.core import materials as mat_mod
from cli_anything.blender.core import lighting as light_mod
from cli_anything.blender.core import modifiers as mod_mod
from cli_anything.blender.core import render as render_mod
import json

out = r"E:\vitepress\.blender-cli\demo.blend-cli.json"
proj = create_scene(
    name="demo",
    engine="CYCLES",
    samples=64,
    resolution_x=1280,
    resolution_y=720,
)

proj["world"]["background_color"] = [0.12, 0.14, 0.18]

obj_mod.add_object(
    proj, mesh_type="cube", name="BaseCube", location=[0, 0, 0.5], rotation=[0, 0, 18]
)
obj_mod.add_object(
    proj,
    mesh_type="sphere",
    name="Ball",
    location=[2.1, 0.2, 0.8],
    scale=[0.8, 0.8, 0.8],
)
obj_mod.add_object(
    proj,
    mesh_type="plane",
    name="Ground",
    location=[0, 0, 0],
    scale=[8, 8, 1],
)
obj_mod.add_object(
    proj,
    mesh_type="monkey",
    name="Suzanne",
    location=[-2.1, 0.15, 1.05],
    rotation=[8, 12, 32],
)

mat_mod.create_material(
    proj, name="MatBlue", color=[0.12, 0.38, 0.92, 1], metallic=0.15, roughness=0.28
)
mat_mod.create_material(
    proj, name="MatOrange", color=[0.98, 0.42, 0.08, 1], metallic=0.0, roughness=0.32
)
mat_mod.create_material(
    proj, name="MatGray", color=[0.62, 0.62, 0.64, 1], roughness=0.55
)

mat_mod.assign_material(proj, 0, 0)
mat_mod.assign_material(proj, 1, 1)
mat_mod.assign_material(proj, 2, 2)
mat_mod.assign_material(proj, 0, 3)

mod_mod.add_modifier(
    proj, "subdivision_surface", 1, params={"levels": 2, "render_levels": 3}
)
mod_mod.add_modifier(
    proj, "subdivision_surface", 3, params={"levels": 2, "render_levels": 2}
)

light_mod.add_camera(
    proj,
    name="Cam",
    location=[6.8, -6.4, 4.6],
    rotation=[62, 0, 48],
    set_active=True,
    focal_length=45,
)
light_mod.add_light(
    proj,
    light_type="SUN",
    name="KeySun",
    location=[3, -2, 8],
    rotation=[-50, 0, 35],
    power=4.5,
)
light_mod.add_light(
    proj,
    light_type="AREA",
    name="Fill",
    location=[-5, -3, 4],
    rotation=[50, 0, -40],
    color=[0.55, 0.7, 1.0],
    power=80,
)
light_mod.add_light(
    proj,
    light_type="AREA",
    name="Rim",
    location=[1.5, 5, 3.5],
    rotation=[70, 0, 180],
    color=[1.0, 0.92, 0.8],
    power=40,
)

render_mod.set_render_settings(proj, use_denoising=True, samples=64)

save_scene(proj, out)
print(json.dumps(get_scene_info(proj), indent=2))
print("saved", out)
