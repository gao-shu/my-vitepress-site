#!/usr/bin/env python3
"""Auto-generated Blender Python script from blender-cli."""

import bpy
import math
import os

# ── Clear Default Scene ──────────────────────────────────────
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

# ── Scene Settings ──────────────────────────────────────────
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1.0
scene.frame_start = 1
scene.frame_end = 250
scene.frame_current = 1
scene.render.fps = 24

# ── Render Settings ─────────────────────────────────────────
scene.render.engine = 'CYCLES'
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
scene.render.resolution_percentage = 100
scene.render.film_transparent = False
scene.cycles.samples = 64
scene.cycles.use_denoising = True

# ── World Settings ──────────────────────────────────────────
world = bpy.data.worlds.get('World')
if world is None:
    world = bpy.data.worlds.new('World')
    scene.world = world
world.use_nodes = True
bg_node = world.node_tree.nodes.get('Background')
if bg_node:
    bg_node.inputs[0].default_value = (0.12, 0.14, 0.18, 1.0)

# ── Materials ───────────────────────────────────────────────
mat_MatBlue = bpy.data.materials.new(name='MatBlue')
mat_MatBlue.use_nodes = True
bsdf_MatBlue = mat_MatBlue.node_tree.nodes.get('Principled BSDF')
if bsdf_MatBlue:
    bsdf_MatBlue.inputs['Base Color'].default_value = (0.12, 0.38, 0.92, 1)
    bsdf_MatBlue.inputs['Metallic'].default_value = 0.15
    bsdf_MatBlue.inputs['Roughness'].default_value = 0.28
    bsdf_MatBlue.inputs['Specular IOR Level'].default_value = 0.5
    bsdf_MatBlue.inputs['Alpha'].default_value = 1.0

mat_MatOrange = bpy.data.materials.new(name='MatOrange')
mat_MatOrange.use_nodes = True
bsdf_MatOrange = mat_MatOrange.node_tree.nodes.get('Principled BSDF')
if bsdf_MatOrange:
    bsdf_MatOrange.inputs['Base Color'].default_value = (0.98, 0.42, 0.08, 1)
    bsdf_MatOrange.inputs['Metallic'].default_value = 0.0
    bsdf_MatOrange.inputs['Roughness'].default_value = 0.32
    bsdf_MatOrange.inputs['Specular IOR Level'].default_value = 0.5
    bsdf_MatOrange.inputs['Alpha'].default_value = 1.0

mat_MatGray = bpy.data.materials.new(name='MatGray')
mat_MatGray.use_nodes = True
bsdf_MatGray = mat_MatGray.node_tree.nodes.get('Principled BSDF')
if bsdf_MatGray:
    bsdf_MatGray.inputs['Base Color'].default_value = (0.62, 0.62, 0.64, 1)
    bsdf_MatGray.inputs['Metallic'].default_value = 0.0
    bsdf_MatGray.inputs['Roughness'].default_value = 0.55
    bsdf_MatGray.inputs['Specular IOR Level'].default_value = 0.5
    bsdf_MatGray.inputs['Alpha'].default_value = 1.0


# ── Objects ─────────────────────────────────────────────────
# Object: BaseCube
bpy.ops.mesh.primitive_cube_add(size=2.0, location=(0, 0, 0.5))
obj = bpy.context.active_object
obj.name = 'BaseCube'
obj.rotation_euler = (math.radians(0), math.radians(0), math.radians(18))
obj.scale = (1.0, 1.0, 1.0)
if 'mat_MatBlue' in dir():
    obj.data.materials.append(mat_MatBlue)

# Object: Ball
bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, segments=32, ring_count=16, location=(2.1, 0.2, 0.8))
obj = bpy.context.active_object
obj.name = 'Ball'
obj.rotation_euler = (math.radians(0.0), math.radians(0.0), math.radians(0.0))
obj.scale = (0.8, 0.8, 0.8)
if 'mat_MatOrange' in dir():
    obj.data.materials.append(mat_MatOrange)
mod = obj.modifiers.new(name='Subdivision Surface', type='SUBSURF')
mod.levels = 2
mod.render_levels = 3

# Object: Ground
bpy.ops.mesh.primitive_plane_add(size=2.0, location=(0, 0, 0))
obj = bpy.context.active_object
obj.name = 'Ground'
obj.rotation_euler = (math.radians(0.0), math.radians(0.0), math.radians(0.0))
obj.scale = (8, 8, 1)
if 'mat_MatGray' in dir():
    obj.data.materials.append(mat_MatGray)

# Object: Suzanne
bpy.ops.mesh.primitive_monkey_add(location=(-2.1, 0.15, 1.05))
obj = bpy.context.active_object
obj.name = 'Suzanne'
obj.rotation_euler = (math.radians(8), math.radians(12), math.radians(32))
obj.scale = (1.0, 1.0, 1.0)
if 'mat_MatBlue' in dir():
    obj.data.materials.append(mat_MatBlue)
mod = obj.modifiers.new(name='Subdivision Surface', type='SUBSURF')
mod.levels = 2
mod.render_levels = 2


# ── Cameras ─────────────────────────────────────────────────
cam_data = bpy.data.cameras.new(name='Cam')
cam_data.type = 'PERSP'
cam_data.lens = 45
cam_data.sensor_width = 36.0
cam_data.clip_start = 0.1
cam_data.clip_end = 1000.0
cam_obj = bpy.data.objects.new('Cam', cam_data)
bpy.context.collection.objects.link(cam_obj)
cam_obj.location = (6.8, -6.4, 4.6)
cam_obj.rotation_euler = (math.radians(62), math.radians(0), math.radians(48))
scene.camera = cam_obj


# ── Lights ──────────────────────────────────────────────────
light_data = bpy.data.lights.new(name='KeySun', type='SUN')
light_data.energy = 4.5
light_data.color = (1.0, 1.0, 1.0)
light_data.angle = 0.00918
light_obj = bpy.data.objects.new('KeySun', light_data)
bpy.context.collection.objects.link(light_obj)
light_obj.location = (3, -2, 8)
light_obj.rotation_euler = (math.radians(-50), math.radians(0), math.radians(35))

light_data = bpy.data.lights.new(name='Fill', type='AREA')
light_data.energy = 80
light_data.color = (0.55, 0.7, 1.0)
light_data.size = 1.0
light_data.size_y = 1.0
light_data.shape = 'RECTANGLE'
light_obj = bpy.data.objects.new('Fill', light_data)
bpy.context.collection.objects.link(light_obj)
light_obj.location = (-5, -3, 4)
light_obj.rotation_euler = (math.radians(50), math.radians(0), math.radians(-40))

light_data = bpy.data.lights.new(name='Rim', type='AREA')
light_data.energy = 40
light_data.color = (1.0, 0.92, 0.8)
light_data.size = 1.0
light_data.size_y = 1.0
light_data.shape = 'RECTANGLE'
light_obj = bpy.data.objects.new('Rim', light_data)
bpy.context.collection.objects.link(light_obj)
light_obj.location = (1.5, 5, 3.5)
light_obj.rotation_euler = (math.radians(70), math.radians(0), math.radians(180))


# ── Keyframes ───────────────────────────────────────────────
# (none)

# ── Render Output ───────────────────────────────────────────
scene.render.image_settings.file_format = 'PNG'
scene.render.filepath = r'E:\vitepress\.blender-cli\render\demo.png'
scene.frame_set(1)

# Render single frame
bpy.ops.render.render(write_still=True)

print('Render complete: E:\vitepress\.blender-cli\render\demo.png')