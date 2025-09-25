class CubeScript extends BaseScriptComponent {
    constructor() {
        super();
    }
    __initialize() {
        super.__initialize();
    }
}
const moveDistance = 0.2;
const script = new CubeScript();
script.cube = null;
const tapEvent = script.createEvent("TapEvent");
tapEvent.bind(() => {
    const pos = script.cube.getTransform().getLocalPosition();
    pos.z += moveDistance;
    script.cube.getTransform().setLocalPosition(pos);
});
//# sourceMappingURL=MoveCube.js.map