const EQLCore = {
    modules: [],
    
    register(module) {
        this.modules.push(module);
    },
    
    analyze(code) {
        // Find the FIRST module that detects this code
        let activeModule = null;
        for (let module of this.modules) {
            if (module.detect && module.detect(code)) {
                activeModule = module;
                break;  // Stop at first match
            }
        }
        
        // If no module detected, use the first one as fallback
        if (!activeModule && this.modules.length > 0) {
            activeModule = this.modules[0];
        }
        
        if (activeModule) {
            console.log("Using module:", activeModule.name);
            const result = activeModule.analyze(code);
            return {
                inputs: result.inputs || [],
                processes: result.processes || [],
                outputs: result.outputs || [],
                lineMap: result.lineMap || {}
            };
        }
        
        // No modules available
        return { inputs: [], processes: [], outputs: [], lineMap: {} };
    }
};
