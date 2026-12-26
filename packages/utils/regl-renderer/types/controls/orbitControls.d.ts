export declare const controlsProps: {
    limits: {
        minDistance: number;
        maxDistance: number;
    };
    drag: number;
    EPS: number;
    zoomToFit: {
        auto: boolean;
        targets: string;
        tightness: number;
    };
    userControl: {
        zoom: boolean;
        zoomSpeed: number;
        rotate: boolean;
        rotateSpeed: number;
        pan: boolean;
        panSpeed: number;
    };
    autoRotate: {
        enabled: boolean;
        speed: number;
    };
    autoAdjustPlanes: boolean;
};
export declare const controlsState: {
    thetaDelta: number;
    phiDelta: number;
    scale: number;
};
export declare const defaults: {
    thetaDelta: number;
    phiDelta: number;
    scale: number;
} & {
    limits: {
        minDistance: number;
        maxDistance: number;
    };
    drag: number;
    EPS: number;
    zoomToFit: {
        auto: boolean;
        targets: string;
        tightness: number;
    };
    userControl: {
        zoom: boolean;
        zoomSpeed: number;
        rotate: boolean;
        rotateSpeed: number;
        pan: boolean;
        panSpeed: number;
    };
    autoRotate: {
        enabled: boolean;
        speed: number;
    };
    autoAdjustPlanes: boolean;
};
export declare const update: ({ controls, camera }: {
    camera: any;
    controls: any;
}, output: any) => {
    controls: {
        thetaDelta: number;
        phiDelta: number;
        scale: number;
        changed: boolean;
    };
    camera: {
        position: any;
        view: any;
    };
};
/**
 * Compute camera state to rotate the camera
 *
 * @param {Object} options - options for rotate
 * @param {Object} options.controls - the controls data/state
 * @param {Object} options.camera - the camera data/state
 * @param {number} [options.speed=1] - the speed of rotate
 * @param {[number, number]} angle - value of the angle to rotate [theta, phi]
 * @returns {{ controls: { thetaDelta: number, phiDelta: number }, camera: Object }} the updated camera data/state
 */
export declare const rotate: ({ controls, camera, speed }: {
    controls: any;
    camera: any;
    speed?: number;
}, angle: [number, number]) => {
    controls: {
        thetaDelta: number;
        phiDelta: number;
    };
    camera: any;
};
/**
 * compute camera state to zoom the camera
 * @param {Object} options - options for zoom
 * @param {Object} options.controls - the controls data/state
 * @param {Object} options.camera - the camera data/state
 * @param {number} [options.speed=1] - the speed of zoom
 * @param {number} [zoomDelta=0] - value of the zoom
 * @returns {{ controls: { scale: number }, camera: Object }} the updated camera data/state
 */
export declare const zoom: ({ controls, camera, speed }: {
    controls: any;
    camera: any;
    speed?: number;
}, zoomDelta?: number) => {
    controls: {
        scale: number;
    };
    camera: any;
};
/**
 * compute camera state to pan the camera
 * @param {Object} options - options for pan
 * @param {Object} options.controls - the controls data/state
 * @param {Object} options.camera - the camera data/state
 * @param {number} [options.speed=1] - the speed of pan
 * @param {[number, number]} delta - value of the raw pan delta
 * @returns {{ controls: Object, camera: { position: Array<number>, target: Array<number> } }} the updated camera data/state
 */
export declare const pan: ({ controls, camera, speed }: {
    controls: any;
    camera: any;
    speed?: number;
}, delta: [number, number]) => {
    controls: any;
    camera: {
        position: Array<number>;
        target: Array<number>;
    };
};
/**
 * compute camera state to 'fit' an object on screen
 * Note1: this is a non optimal but fast & easy implementation
 * @param {Object} options - options for zoomToFit
 * @param {Object} options.controls - the controls data/state
 * @param {Object} options.camera - the camera data/state
 * @param {Array<Object>} options.entities - an array of entities (see entitiesFromSolids)
 * @returns {{ controls: Object, camera: Object }} the updated camera data/state
 */
export declare const zoomToFit: ({ controls, camera, entities }: {
    controls: any;
    camera: any;
    entities: Array<any>;
}) => {
    controls: any;
    camera: any;
};
/**
 * compute controls state to 'reset it' to the given state
 * Note1: this is a non optimal but fast & easy implementation
 * @param {Object} options - options for reset
 * @param {Object} options.controls - the controls data/state
 * @param {Object} options.camera - the camera data/state
 * @param {Object} desiredState - the state to reset the camera to: defaults to default values
 * @returns {{ controls: { thetaDelta: number, phiDelta: number, scale: number }, camera: { position: Array<number>, target: Array<number>, projection: Array<number>, view: Array<number> } }} the updated camera data/state
 */
export declare const reset: ({ controls, camera }: {
    controls: any;
    camera: any;
}, desiredState: any) => {
    controls: {
        thetaDelta: number;
        phiDelta: number;
        scale: number;
    };
    camera: {
        position: Array<number>;
        target: Array<number>;
        projection: Array<number>;
        view: Array<number>;
    };
};
