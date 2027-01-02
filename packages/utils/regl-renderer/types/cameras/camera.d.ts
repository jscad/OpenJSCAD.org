export declare const fromOrthographicToPerspective: (orthographicCamera: any) => any;
export declare const fromPerspectiveToOrthographic: (perspectiveCamera: any) => any;
export declare const toPerspectiveView: ({ camera }: {
    camera: any;
}) => {
    view: any;
    position: any[];
};
/**
 * Calculate the camera view and position for acheiving the given preset view.
 */
export declare const toPresetView: (viewName: any, { camera }: {
    camera: any;
}) => {
    view: any;
    position: any;
};
