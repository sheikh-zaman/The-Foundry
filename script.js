// Tool Finder Map
document.addEventListener('DOMContentLoaded', function() {
    initializeToolMap();
    initializeCostEstimator();
});

function initializeToolMap() {
    const mapContainer = document.getElementById('toolMap');
    if (!mapContainer) return;

    // Sample workshop locations (in percentage coordinates for the map)
    const workshops = [
        { x: 20, y: 30, type: 'three-d-printer', name: 'Downtown Workshop', tools: ['3D Printer', 'Laser Cutter'] },
        { x: 45, y: 25, type: 'cnc', name: 'Industrial Hub', tools: ['CNC Machine', '3D Printer'] },
        { x: 70, y: 40, type: 'laser-cutter', name: 'Maker Space', tools: ['Laser Cutter', '3D Printer'] },
        { x: 35, y: 60, type: 'three-d-printer', name: 'Tech Center', tools: ['3D Printer'] },
        { x: 60, y: 70, type: 'cnc', name: 'Fabrication Lab', tools: ['CNC Machine', 'Laser Cutter'] },
        { x: 80, y: 55, type: 'laser-cutter', name: 'Design Studio', tools: ['Laser Cutter'] },
        { x: 25, y: 75, type: 'three-d-printer', name: 'Innovation Lab', tools: ['3D Printer', 'CNC Machine'] },
        { x: 55, y: 15, type: 'cnc', name: 'Production Facility', tools: ['CNC Machine'] },
    ];

    // Create markers for each workshop
    workshops.forEach(workshop => {
        const marker = document.createElement('div');
        marker.className = `map-marker ${workshop.type}`;
        marker.style.left = `${workshop.x}%`;
        marker.style.top = `${workshop.y}%`;
        marker.setAttribute('data-workshop', JSON.stringify(workshop));
        
        // Add tooltip
        marker.title = `${workshop.name}\nTools: ${workshop.tools.join(', ')}`;
        
        // Add click event to show workshop details
        marker.addEventListener('click', function() {
            showWorkshopDetails(workshop);
        });

        mapContainer.appendChild(marker);
    });

    // Add connection lines between nearby workshops (network visualization)
    drawNetworkConnections(mapContainer, workshops);
}

function drawNetworkConnections(mapContainer, workshops) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.pointerEvents = 'none';
    svg.style.zIndex = '1';

    // Draw lines between workshops that are close to each other
    workshops.forEach((workshop1, i) => {
        workshops.slice(i + 1).forEach(workshop2 => {
            const distance = Math.sqrt(
                Math.pow(workshop1.x - workshop2.x, 2) + 
                Math.pow(workshop1.y - workshop2.y, 2)
            );
            
            // Connect workshops that are within 35% distance
            if (distance < 35) {
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', `${workshop1.x}%`);
                line.setAttribute('y1', `${workshop1.y}%`);
                line.setAttribute('x2', `${workshop2.x}%`);
                line.setAttribute('y2', `${workshop2.y}%`);
                line.setAttribute('stroke', '#4CAF50');
                line.setAttribute('stroke-width', '1');
                line.setAttribute('stroke-opacity', '0.3');
                line.setAttribute('stroke-dasharray', '3,3');
                svg.appendChild(line);
            }
        });
    });

    mapContainer.appendChild(svg);
}

function showWorkshopDetails(workshop) {
    // Create a modal or alert with workshop details
    const details = `
        ${workshop.name}
        
        Available Tools:
        ${workshop.tools.map(tool => `• ${tool}`).join('\n')}
        
        Click to book this workshop!
    `;
    
    // Simple alert for now (could be enhanced with a modal)
    alert(details);
}

// Cost Estimator
function initializeCostEstimator() {
    const calculateBtn = document.getElementById('calculateBtn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateCost);
    }

    // Also calculate on input change
    const inputs = ['toolType', 'materialType', 'quantity', 'complexity'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('change', calculateCost);
        }
    });
}

function calculateCost() {
    const toolType = document.getElementById('toolType').value;
    const materialType = document.getElementById('materialType').value;
    const quantity = parseInt(document.getElementById('quantity').value) || 1;
    const complexity = document.getElementById('complexity').value;

    // Base hourly rates for tools
    const toolRates = {
        '3d-printer': 25,
        'cnc': 45,
        'laser-cutter': 30
    };

    // Material costs per unit
    const materialCosts = {
        'pla': 0.05,
        'abs': 0.07,
        'aluminum': 2.50,
        'wood': 0.80,
        'acrylic': 1.20
    };

    // Complexity multipliers
    const complexityMultipliers = {
        'simple': 1.0,
        'moderate': 1.5,
        'complex': 2.5
    };

    // Calculate tool rental cost (based on complexity and quantity)
    const baseToolRate = toolRates[toolType];
    const complexityMultiplier = complexityMultipliers[complexity];
    const hours = quantity * complexityMultiplier;
    const toolCost = baseToolRate * hours;

    // Calculate material cost
    const materialUnitCost = materialCosts[materialType] || 0;
    const materialCost = materialUnitCost * quantity * 100; // Assuming 100 units per item

    // Calculate operator time cost (20% of tool cost)
    const operatorCost = toolCost * 0.2;

    // Total cost
    const totalCost = toolCost + materialCost + operatorCost;

    // Update the display
    document.getElementById('toolCost').textContent = `$${toolCost.toFixed(2)}`;
    document.getElementById('materialCost').textContent = `$${materialCost.toFixed(2)}`;
    document.getElementById('operatorCost').textContent = `$${operatorCost.toFixed(2)}`;
    document.getElementById('totalCost').textContent = `$${totalCost.toFixed(2)}`;
}

// Initialize with default calculation
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(calculateCost, 100);
});

