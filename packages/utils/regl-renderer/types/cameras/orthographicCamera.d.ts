export declare const cameraState: {
    view: any;
    projection: any;
    matrix: any;
    near: number;
    far: number;
    up: number[];
    eye: Float32Array<ArrayBuffer>;
    position: number[];
    target: number[];
    fov: number;
    aspect: number;
    viewport: number[];
    zoom: number;
    projectionType: string;
};
export declare const cameraProps: {};
export declare const setProjection: (camera: any, input: any) => {
    projection: any;
    aspect: number;
    viewport: any[];
};
