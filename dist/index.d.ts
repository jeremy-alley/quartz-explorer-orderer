interface OrderPluginOptions {
    /** The path to your JSON sorting configuration file relative to the root directory */
    jsonPath: string;
}
declare function QuartzExplorerOrdererPlugin(userOpts: OrderPluginOptions): {
    name: string;
    /**
     * Custom sorting function for Explorer elements
     * Quartz nodes are structured with metadata (e.g., node.file, node.name)
     */
    sortFn: (a: any, b: any) => any;
};

export { QuartzExplorerOrdererPlugin };
