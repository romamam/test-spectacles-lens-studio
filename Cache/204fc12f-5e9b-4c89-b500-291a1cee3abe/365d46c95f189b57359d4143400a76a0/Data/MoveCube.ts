@component
export class CubeScript extends BaseScriptComponent {
    cube: SceneObject;
}

const moveDistance = 0.2;

const script = new CubeScript();
script.cube = null as unknown as SceneObject;

const tapEvent = script.createEvent("TapEvent");
tapEvent.bind(() => {
    const pos = script.cube.getTransform().getLocalPosition();
    pos.z += moveDistance;
    script.cube.getTransform().setLocalPosition(pos);
});