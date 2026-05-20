const LuaModule = {
    name: 'Lua',
    
detect(code) {
    // Lua-specific patterns
    return code.includes('love.') || 
           code.includes('function love.') ||
           (code.includes('--') && code.includes('local')) ||
           code.includes('..') ||  // Lua concatenation
           code.includes('math.abs');
},    
    analyze(code) {
        const inputs = [], processes = [], outputs = [];
        const lines = code.split('\n');
        const lineMap = {};
        
        lines.forEach((line, idx) => {
            const lineNum = idx + 1;
            
            if (line.includes('love.keyboard') || line.includes('love.mouse')) {
                inputs.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'input';
            }
            else if (line.includes('love.graphics')) {
                outputs.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'output';
            }
            else if (line.includes('print')) {
                outputs.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'output';
            }
            else if (line.includes('=') && !line.includes('==')) {
                processes.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'process';
            }
            else if (line.includes('if') || line.includes('for') || line.includes('while')) {
                processes.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'process';
            }
        });
        
        return { inputs, processes, outputs, lineMap };
    }
};

EQLCore.register(LuaModule);
