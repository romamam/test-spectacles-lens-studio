@component
export class CubeScript extends BaseScriptComponent {
    cube: SceneObject;
    
    private readonly moveDistance = 0.2;
    
    constructor() {
        super();
        
        const tapEvent = this.createEvent("TapEvent");
        tapEvent.bind(() => {
            if (this.cube) {
                const pos = this.cube.getTransform().getLocalPosition();
                pos.z += this.moveDistance;
                this.cube.getTransform().setLocalPosition(pos);
            }
        });
    }
}