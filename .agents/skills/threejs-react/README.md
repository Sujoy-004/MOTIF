# Three.js + React Skill

Practical guidance for AI assistants building and debugging browser 3D with Three.js and React Three Fiber.

The skill connects rendering, React lifecycle, imported assets and gameplay behavior. It focuses on failures that can look correct in application state while remaining wrong on screen.

## What it covers

- Scene ownership, asynchronous startup and React effect cleanup.
- GLTF fitting, independent character skeletons, materials and animation poses.
- Static batching, semantic picking and demand rendering.
- Shadow framing, anti-aliasing, textures and desktop/mobile quality decisions.
- Visual browser verification, meaningful geometry assertions and performance evidence.
- Device continuation and recovery checkpoints when persistence is in scope.

## Install

Clone this repository into the skill directory supported by your assistant, using `threejs-react` as the folder name. For environments that discover shared agent skills:

```sh
git clone https://github.com/breakerh/threejs-react-skill.git ~/.agents/skills/threejs-react
```

Alternatively, download the release ZIP and extract its `threejs-react` folder into your assistant's skill directory. Discovery locations differ between tools; follow your tool's documented configuration.

## Use

Ask your assistant to use the `threejs-react` skill for a browser 3D task, or load [SKILL.md](SKILL.md) directly. The instructions are self-contained and do not require previous conversations or a particular assistant API. Optional `agents/openai.yaml` metadata can be ignored by other tools.

The entrypoint routes to focused references rather than loading every topic for every task. The assistant should inspect installed library versions and the project's constraints before applying changes.

## Companion toolkit

[threejs-layout](https://github.com/breakerh/threejs-layout) provides orthographic diagnostics, bounds reports and placement helpers. This skill covers the broader React/rendering workflow and can be used independently. A bounding-box report complements visual inspection; it does not prove physical contact or intended appearance.

## Structure

| File | Purpose |
| --- | --- |
| [SKILL.md](SKILL.md) | Entry point and workflow |
| [Architecture](references/architecture.md) | State, effects, ownership, batching and continuation |
| [Assets and interactions](references/assets-interactions.md) | Models, animation, transforms and picking |
| [Rendering](references/rendering.md) | Quality and performance |
| [Verification](references/verification.md) | Browser and visual checks |
| [Tool routing](references/tool-routing.md) | Selecting available tools and complementary skills |

The guidance draws on practical development and debugging, with links to official documentation. It includes no private project source or conversation logs. Validation checks skill structure and links; it is not a claim of compatibility with every library version or device.

## License

MIT. See [LICENSE](LICENSE).
