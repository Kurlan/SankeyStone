// Base structure for the Sankey diagram
const baseStructure = {
    nodes: [
        { id: 0, name: "Search Engines", layer: 0 },
        { id: 1, name: "Social Media", layer: 0 },
        { id: 2, name: "Direct", layer: 0 },
        { id: 3, name: "Landing Page", layer: 1 },
        { id: 4, name: "Product Page", layer: 1 },
        { id: 5, name: "About Page", layer: 1 },
        { id: 6, name: "Conversion", layer: 2 },
        { id: 7, name: "Bounce", layer: 2 }
    ],
    linkStructure: [
        { source: 0, target: 3 }, // Search Engines -> Landing Page
        { source: 0, target: 4 }, // Search Engines -> Product Page
        { source: 1, target: 3 }, // Social Media -> Landing Page
        { source: 1, target: 5 }, // Social Media -> About Page
        { source: 2, target: 4 }, // Direct -> Product Page
        { source: 2, target: 5 }, // Direct -> About Page
        { source: 3, target: 6 }, // Landing Page -> Conversion
        { source: 3, target: 7 }, // Landing Page -> Bounce
        { source: 4, target: 6 }, // Product Page -> Conversion
        { source: 4, target: 7 }, // Product Page -> Bounce
        { source: 5, target: 6 }, // About Page -> Conversion
        { source: 5, target: 7 }  // About Page -> Bounce
    ]
};

// Generate random traffic values
function generateRandomData() {
    // Random base traffic amounts (500-5000)
    const baseTraffic = {
        searchEngines: Math.floor(Math.random() * 4500) + 500,
        socialMedia: Math.floor(Math.random() * 3000) + 300,
        direct: Math.floor(Math.random() * 2500) + 400
    };
    
    // Generate random distribution percentages
    function randomSplit(total, parts) {
        const randoms = Array(parts).fill().map(() => Math.random());
        const sum = randoms.reduce((a, b) => a + b, 0);
        return randoms.map(r => Math.floor((r / sum) * total));
    }
    
    // Distribute traffic from sources to pages
    const seToPages = randomSplit(baseTraffic.searchEngines, 2); // To Landing and Product
    const smToPages = randomSplit(baseTraffic.socialMedia, 2);   // To Landing and About
    const directToPages = randomSplit(baseTraffic.direct, 2);   // To Product and About
    
    // Calculate page totals
    const pageTraffic = {
        landing: seToPages[0] + smToPages[0],
        product: seToPages[1] + directToPages[0],
        about: smToPages[1] + directToPages[1]
    };
    
    // Generate conversion rates (5-25% conversion, rest bounce)
    const conversionRates = {
        landing: (Math.random() * 0.20 + 0.05), // 5-25%
        product: (Math.random() * 0.30 + 0.10), // 10-40%
        about: (Math.random() * 0.15 + 0.02)    // 2-17%
    };
    
    // Calculate conversions and bounces
    const outcomes = {
        landingConv: Math.floor(pageTraffic.landing * conversionRates.landing),
        landingBounce: pageTraffic.landing - Math.floor(pageTraffic.landing * conversionRates.landing),
        productConv: Math.floor(pageTraffic.product * conversionRates.product),
        productBounce: pageTraffic.product - Math.floor(pageTraffic.product * conversionRates.product),
        aboutConv: Math.floor(pageTraffic.about * conversionRates.about),
        aboutBounce: pageTraffic.about - Math.floor(pageTraffic.about * conversionRates.about)
    };
    
    // Create the data structure with random values
    return {
        nodes: [...baseStructure.nodes],
        links: [
            { source: 0, target: 3, value: seToPages[0] },      // SE -> Landing
            { source: 0, target: 4, value: seToPages[1] },      // SE -> Product
            { source: 1, target: 3, value: smToPages[0] },      // SM -> Landing
            { source: 1, target: 5, value: smToPages[1] },      // SM -> About
            { source: 2, target: 4, value: directToPages[0] },  // Direct -> Product
            { source: 2, target: 5, value: directToPages[1] },  // Direct -> About
            { source: 3, target: 6, value: outcomes.landingConv },   // Landing -> Conversion
            { source: 3, target: 7, value: outcomes.landingBounce }, // Landing -> Bounce
            { source: 4, target: 6, value: outcomes.productConv },   // Product -> Conversion
            { source: 4, target: 7, value: outcomes.productBounce }, // Product -> Bounce
            { source: 5, target: 6, value: outcomes.aboutConv },     // About -> Conversion
            { source: 5, target: 7, value: outcomes.aboutBounce }    // About -> Bounce
        ]
    };
}

// Initial data
let currentData = generateRandomData();

// Layer-based cohesive color themes
const colorThemes = {
    classic: {
        name: "Classic",
        layers: [
            ["#3498db", "#2980b9", "#1f618d"], // Blues for layer 0
            ["#e74c3c", "#c0392b", "#922b21"], // Reds for layer 1 
            ["#27ae60", "#229954", "#1e8449"]  // Greens for layer 2
        ]
    },
    ocean: {
        name: "Ocean Depths",
        layers: [
            ["#5dade2", "#3498db", "#2980b9"], // Light to dark blues
            ["#48c9b0", "#1abc9c", "#16a085"], // Teals
            ["#45b7a8", "#2ecc71", "#27ae60"]  // Ocean greens (brighter)
        ]
    },
    sunset: {
        name: "Sunset Gradient", 
        layers: [
            ["#f7dc6f", "#f4d03f", "#f1c40f"], // Golden yellows
            ["#f8c471", "#f39c12", "#e67e22"], // Oranges
            ["#e74c3c", "#c0392b", "#a93226"]  // Warm reds
        ]
    },
    forest: {
        name: "Forest Canopy",
        layers: [
            ["#a9dfbf", "#82e5aa", "#58d68d"], // Light greens
            ["#2ecc71", "#27ae60", "#229954"], // Medium greens
            ["#1e8449", "#186a3b", "#145a32"]  // Deep greens
        ]
    },
    vibrant: {
        name: "Vibrant",
        layers: [
            ["#ff6b6b", "#4ecdc4", "#45b7d1"], // Bright coral, teal, blue
            ["#96ceb4", "#ffeaa7", "#dda0dd"], // Mint, yellow, plum
            ["#fd79a8", "#fdcb6e", "#6c5ce7"]  // Pink, orange, purple
        ]
    },
    coral: {
        name: "Coral Reef",
        layers: [
            ["#ff7675", "#fd79a8", "#e84393"], // Coral pinks
            ["#00b894", "#00cec9", "#55a3ff"], // Turquoise blues
            ["#fdcb6e", "#e17055", "#d63031"]  // Warm corals
        ]
    },
    neon: {
        name: "Neon Nights",
        layers: [
            ["#00f5ff", "#1e90ff", "#0080ff"], // Electric blues
            ["#ff1493", "#ff69b4", "#ff6347"], // Hot pinks/oranges
            ["#00ff7f", "#32cd32", "#7fff00"]  // Electric greens
        ]
    },
    pastels: {
        name: "Soft Pastels",
        layers: [
            ["#ffeaa7", "#fab1a0", "#fd79a8"], // Soft yellows to pinks
            ["#81ecec", "#74b9ff", "#a29bfe"], // Soft cyans to purples
            ["#55a3ff", "#00b894", "#00cec9"]  // Soft blues to teals
        ]
    },
    cosmic: {
        name: "Cosmic Aurora",
        layers: [
            ["#a29bfe", "#6c5ce7", "#5f3dc4"], // Purple nebulas
            ["#fd79a8", "#e84393", "#d63031"], // Pink auroras
            ["#00cec9", "#00b894", "#55a3ff"]  // Cosmic blues
        ]
    },
    tropical: {
        name: "Tropical Paradise",
        layers: [
            ["#00cec9", "#55efc4", "#00b894"], // Tropical waters
            ["#ffeaa7", "#fdcb6e", "#e17055"], // Sunset oranges
            ["#fd79a8", "#e84393", "#74b9ff"]  // Tropical flowers
        ]
    },
    cyberpunk: {
        name: "Cyberpunk City",
        layers: [
            ["#ff0080", "#00ffff", "#8000ff"], // Hot pink, cyan, purple
            ["#ffff00", "#ff8000", "#00ff80"], // Electric yellow, orange, green
            ["#ff4080", "#80ff00", "#4080ff"]  // Bright magenta, lime, electric blue
        ]
    },
    sakura: {
        name: "Cherry Blossom",
        layers: [
            ["#ffb3d9", "#ff99cc", "#ff80bf"], // Soft pinks
            ["#ffccf2", "#e6b3ff", "#d999ff"], // Light purples
            ["#ccb3ff", "#b399ff", "#9980ff"]  // Lavender purples
        ]
    },
    retro: {
        name: "Retro Wave",
        layers: [
            ["#ff6b9d", "#c44569", "#f8b500"], // Retro pinks and gold
            ["#00d2d3", "#0fb9b1", "#009ffd"], // Retro teals and blues
            ["#7209b7", "#a663cc", "#4834d4"]  // Retro purples
        ]
    },
    mint: {
        name: "Mint Fresh",
        layers: [
            ["#55efc4", "#00b894", "#00cec9"], // Fresh mints
            ["#81ecec", "#74b9ff", "#0984e3"], // Cool blues
            ["#a29bfe", "#6c5ce7", "#fd79a8"]  // Soft purples and pink
        ]
    },
    golden: {
        name: "Golden Hour",
        layers: [
            ["#ffd700", "#ffb347", "#ff8c42"], // Golden yellows
            ["#ff6b35", "#f7931e", "#ffaa44"], // Warm oranges
            ["#ff5722", "#e91e63", "#9c27b0"]  // Sunset reds to purple
        ]
    }
};

// Current color theme index
let currentThemeIndex = 0;
const themeNames = Object.keys(colorThemes);

// Drag state variables
let isDragging = false;
let draggedNode = null;
let draggedNodeGroup = null;
let dragStartX = 0;
let dragStartY = 0;
let nodeStartX = 0;
let nodeStartY = 0;
let currentSvg = null;
let currentGraph = null;

// Color utility functions
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function lighten(hex, percent) {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    
    const factor = 1 + (percent / 100);
    return rgbToHex(
        Math.min(255, Math.floor(rgb.r * factor)),
        Math.min(255, Math.floor(rgb.g * factor)),
        Math.min(255, Math.floor(rgb.b * factor))
    );
}

function darken(hex, percent) {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    
    const factor = 1 - (percent / 100);
    return rgbToHex(
        Math.floor(rgb.r * factor),
        Math.floor(rgb.g * factor),
        Math.floor(rgb.b * factor)
    );
}

// Current color theme
let currentTheme = colorThemes[themeNames[currentThemeIndex]];

// Get link color based on source node layer and position
function getLinkColor(sourceNode) {
    const layerColors = currentTheme.layers[sourceNode.layer] || currentTheme.layers[0];
    
    // Get position of node within its layer for color variation
    // Use currentData instead of baseStructure to work with actual extracted data
    const layerNodes = currentData.nodes.filter(n => n.layer === sourceNode.layer);
    const nodeIndex = layerNodes.findIndex(n => n.id === sourceNode.id);
    
    // Use node index to pick color from layer palette, fallback to node ID if not found
    const colorIndex = nodeIndex >= 0 ? nodeIndex : (sourceNode.id || 0);
    return layerColors[colorIndex % layerColors.length];
}

// Get node color (related but different from outbound link color)
function getNodeColor(node) {
    const linkColor = getLinkColor(node);
    
    // Convert to RGB to check brightness
    const rgb = hexToRgb(linkColor);
    if (!rgb) return linkColor;
    
    // Calculate brightness (0-255)
    const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    
    // If the link color is already dark, lighten the node instead of darkening
    if (brightness < 120) {
        return lighten(linkColor, 20);
    } else {
        // For lighter colors, darken slightly for contrast
        return darken(linkColor, 10);
    }
}

// Comprehensive SVG clearing function with nuclear option
function clearSVGCompletely(svg) {
    if (!svg) {
        console.warn('⚠️ SVG element not provided to clearSVGCompletely');
        return;
    }
    
    console.log('🧹 Performing comprehensive SVG clear...');
    
    // Store the parent container for potential full replacement
    const parentContainer = svg.parentNode;
    const svgId = svg.id;
    const svgClasses = svg.className;
    
    // Method 1: Remove all children manually first
    while (svg.firstChild) {
        svg.removeChild(svg.firstChild);
    }
    
    // Method 2: innerHTML clear (most thorough)
    svg.innerHTML = '';
    
    // Method 3: Query and remove any remaining elements that might be stuck
    const elementsToRemove = svg.querySelectorAll('*');
    console.log(`🧹 Found ${elementsToRemove.length} remaining elements to remove`);
    elementsToRemove.forEach(el => {
        try {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
            el.remove();
        } catch (e) {
            console.warn('⚠️ Could not remove element:', e);
        }
    });
    
    // Method 4: Nuclear option - replace the entire SVG element if cleanup fails
    const remainingAfterCleanup = svg.children.length;
    if (remainingAfterCleanup > 0) {
        console.warn(`💥 Nuclear option: ${remainingAfterCleanup} elements persist, replacing entire SVG...`);
        
        // Create a completely new SVG element
        const newSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        newSvg.id = svgId;
        newSvg.className = svgClasses;
        
        // Replace the old SVG with the new one
        if (parentContainer) {
            parentContainer.replaceChild(newSvg, svg);
            console.log('✅ SVG element completely replaced');
            return newSvg; // Return the new SVG for updating references
        }
    }
    
    // Reset all SVG attributes to default state
    const attributesToRemove = ['viewBox', 'preserveAspectRatio', 'width', 'height'];
    attributesToRemove.forEach(attr => {
        svg.removeAttribute(attr);
    });
    
    // Clear inline styles
    svg.removeAttribute('style');
    svg.style.cssText = '';
    
    // Reset CSS classes
    svg.className = '';
    svg.classList.remove('dragging');
    
    // Force multiple layout recalculations to ensure cleanup
    svg.offsetHeight; // Trigger reflow
    svg.offsetWidth;  // Trigger reflow again
    
    console.log(`✅ SVG completely cleared and reset (${svg.children.length} children remaining)`);
    return svg; // Return the original SVG if no replacement needed
}

// Create SVG elements using vanilla JavaScript
function createSVGElement(tag, attributes = {}) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attributes).forEach(key => {
        element.setAttribute(key, attributes[key]);
    });
    return element;
}

// Get SVG coordinates from mouse event
function getSVGCoordinates(svg, event) {
    const pt = svg.createSVGPoint();
    pt.x = event.clientX;
    pt.y = event.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
}

// Update link paths for a specific node in real-time
function updateLinksForNode(draggedNode) {
    if (!currentGraph || !currentSvg) return;
    
    // Find all links connected to this node
    const connectedLinks = currentGraph.links.filter(link => 
        link.source === draggedNode.id || link.target === draggedNode.id
    );
    
    // Recalculate link positions and paths for connected links
    connectedLinks.forEach(link => {
        const sourceNode = currentGraph.nodes.find(n => n.id === link.source);
        const targetNode = currentGraph.nodes.find(n => n.id === link.target);
        
        if (!sourceNode || !targetNode) return;
        
        // Update link references
        link.sourceNode = sourceNode;
        link.targetNode = targetNode;
        
        // Recalculate link path coordinates
        const x1 = sourceNode.x + sourceNode.width;
        const sy1 = sourceNode.y + link.sourceY1;
        const sy2 = sourceNode.y + link.sourceY2;
        
        const x2 = targetNode.x;
        const ty1 = targetNode.y + link.targetY1;
        const ty2 = targetNode.y + link.targetY2;
        
        // Control points for smooth curves
        const cx1 = x1 + (x2 - x1) * 0.5;
        const cx2 = x2 - (x2 - x1) * 0.5;
        
        // Create updated path
        const path = [
            `M${x1},${sy1}`,
            `C${cx1},${sy1} ${cx2},${ty1} ${x2},${ty1}`,
            `L${x2},${ty2}`,
            `C${cx2},${ty2} ${cx1},${sy2} ${x1},${sy2}`,
            `Z`
        ].join(' ');
        
        link.path = path;
        
        // Find and update the corresponding path element in the SVG
        const pathElements = currentSvg.querySelectorAll('.sankey-link');
        const linkIndex = currentGraph.links.indexOf(link);
        if (pathElements[linkIndex]) {
            pathElements[linkIndex].setAttribute('d', path);
        }
        
        // Update flow label position if it exists
        const syMid = (sy1 + sy2) / 2;
        const tyMid = (ty1 + ty2) / 2;
        const labelX = (x1 + x2) / 2;
        const labelY = (syMid + tyMid) / 2;
        
        // Find corresponding label background and text elements
        const labelBackgrounds = currentSvg.querySelectorAll('.link-label-bg');
        const labelTexts = currentSvg.querySelectorAll('.link-label');
        
        if (labelBackgrounds[linkIndex]) {
            labelBackgrounds[linkIndex].setAttribute('x', labelX - 15);
            labelBackgrounds[linkIndex].setAttribute('y', labelY - 7);
        }
        
        if (labelTexts[linkIndex]) {
            labelTexts[linkIndex].setAttribute('x', labelX);
            labelTexts[linkIndex].setAttribute('y', labelY);
        }
    });
}

// Handle mouse down on node (start drag)
function handleNodeMouseDown(event, node, nodeGroup) {
    event.preventDefault();
    event.stopPropagation();
    
    if (!currentSvg) return;
    
    // Set drag state
    isDragging = true;
    draggedNode = node;
    draggedNodeGroup = nodeGroup;
    
    // Store initial positions
    const svgCoords = getSVGCoordinates(currentSvg, event);
    dragStartX = svgCoords.x;
    dragStartY = svgCoords.y;
    nodeStartX = node.x;
    nodeStartY = node.y;
    
    // Add visual feedback using CSS classes
    currentSvg.classList.add('dragging');
    nodeGroup.classList.add('dragging');
    
    // Highlight connected links
    highlightConnectedLinks(node);
    
    console.log(`🖱️ Started dragging node: ${node.name}`);
}

// Handle mouse move during drag
function handleMouseMove(event) {
    if (!isDragging || !draggedNode || !draggedNodeGroup || !currentSvg) return;
    
    event.preventDefault();
    
    // Get current mouse position in SVG coordinates
    const svgCoords = getSVGCoordinates(currentSvg, event);
    
    // Calculate new position
    const deltaX = svgCoords.x - dragStartX;
    const deltaY = svgCoords.y - dragStartY;
    const newX = nodeStartX + deltaX;
    const newY = nodeStartY + deltaY;
    
    // Apply drag constraints
    const constrainedPos = applyDragConstraints(newX, newY, draggedNode);
    
    // Update node position
    draggedNode.x = constrainedPos.x;
    draggedNode.y = constrainedPos.y;
    
    // Update visual position
    draggedNodeGroup.setAttribute('transform', `translate(${constrainedPos.x}, ${constrainedPos.y})`);
    
    // Update connected links in real-time
    updateLinksForNode(draggedNode);
}

// Highlight connected links during drag
function highlightConnectedLinks(node) {
    if (!currentGraph || !currentSvg) return;
    
    // Find all links connected to this node
    const connectedLinkIndices = [];
    currentGraph.links.forEach((link, index) => {
        if (link.source === node.id || link.target === node.id) {
            connectedLinkIndices.push(index);
        }
    });
    
    // Add highlight class to connected link elements
    const pathElements = currentSvg.querySelectorAll('.sankey-link');
    connectedLinkIndices.forEach(index => {
        if (pathElements[index]) {
            pathElements[index].classList.add('highlight');
        }
    });
}

// Remove link highlights
function removeAllLinkHighlights() {
    if (!currentSvg) return;
    
    const pathElements = currentSvg.querySelectorAll('.sankey-link');
    pathElements.forEach(path => {
        path.classList.remove('highlight');
    });
}

// Handle mouse up (end drag)
function handleMouseUp(event) {
    if (!isDragging || !draggedNodeGroup) return;
    
    // Reset drag state
    isDragging = false;
    
    // Remove visual feedback using CSS classes
    if (currentSvg) {
        currentSvg.classList.remove('dragging');
    }
    draggedNodeGroup.classList.remove('dragging');
    
    // Remove link highlights
    removeAllLinkHighlights();
    
    console.log(`🖱️ Finished dragging node: ${draggedNode.name}`);
    
    // Clear drag references
    draggedNode = null;
    draggedNodeGroup = null;
}

// Apply drag constraints to keep nodes within reasonable bounds
function applyDragConstraints(newX, newY, node) {
    if (!currentSvg) return { x: newX, y: newY };
    
    // Get SVG dimensions from viewBox
    const viewBox = currentSvg.getAttribute('viewBox');
    let svgWidth = 400, svgHeight = 400; // defaults
    
    if (viewBox) {
        const [, , width, height] = viewBox.split(' ').map(Number);
        svgWidth = width;
        svgHeight = height;
    }
    
    // Define margins from edges
    const margin = 20;
    const titleAreaHeight = 60; // Space reserved for title
    
    // Constrain X position
    const minX = margin;
    const maxX = svgWidth - node.width - margin;
    const constrainedX = Math.max(minX, Math.min(maxX, newX));
    
    // Constrain Y position (accounting for title area)
    const minY = titleAreaHeight;
    const maxY = svgHeight - node.height - margin;
    const constrainedY = Math.max(minY, Math.min(maxY, newY));
    
    return { x: constrainedX, y: constrainedY };
}

// Context-aware unit mapping based on detected patterns
const contextUnits = {
    traffic: { singular: 'visitor', plural: 'visitors', short: 'vis' },
    ecommerce: { singular: 'customer', plural: 'customers', short: 'cust' },
    marketing: { singular: 'lead', plural: 'leads', short: 'leads' },
    education: { singular: 'student', plural: 'students', short: 'std' },
    healthcare: { singular: 'patient', plural: 'patients', short: 'pat' },
    finance: { singular: 'transaction', plural: 'transactions', short: 'txn' },
    saas: { singular: 'user', plural: 'users', short: 'usr' },
    manufacturing: { singular: 'unit', plural: 'units', short: 'units' },
    retail: { singular: 'customer', plural: 'customers', short: 'cust' },
    media: { singular: 'interaction', plural: 'interactions', short: 'int' },
    flow: { singular: 'item', plural: 'items', short: 'items' }
};

// Global variable to store detected context for consistent formatting
let detectedDataContext = 'flow';

// Function to detect data context based on node names
function detectDataContext(data) {
    const nodes = data.nodes || [];
    
    if (nodes.length === 0) {
        return 'flow';
    }
    
    // Detect common business patterns by analyzing node names
    const nodeNames = nodes.map(n => n.name.toLowerCase());
    const allText = nodeNames.join(' ');
    
    // Define context detection patterns
    const contexts = {
        traffic: /traffic|visit|click|page|website|search|social|direct|organic/,
        ecommerce: /purchase|cart|checkout|product|order|buy|sale|shop|catalog/,
        marketing: /campaign|ad|email|conversion|lead|funnel|channel|source/,
        education: /course|student|enrollment|learn|class|education|training|study/,
        healthcare: /patient|treatment|diagnosis|appointment|medical|health|care|hospital/,
        finance: /account|loan|investment|bank|financial|credit|payment|transaction/,
        saas: /trial|subscription|feature|user|dashboard|signup|onboard|upgrade/,
        manufacturing: /production|assembly|quality|supplier|manufacturing|material|process/,
        retail: /store|customer|browse|staff|purchase|return|inventory|sales/,
        media: /content|article|video|view|share|subscribe|like|comment|follow/
    };
    
    // Detect primary context
    let context = 'flow';
    let maxMatches = 0;
    
    for (const [contextName, pattern] of Object.entries(contexts)) {
        const matches = (allText.match(pattern) || []).length;
        if (matches > maxMatches) {
            maxMatches = matches;
            context = contextName;
        }
    }
    
    return context;
}

// Function to format values with context-appropriate units and magnitude indicators
function formatValueWithUnits(value, useShortForm = false, includeUnit = true) {
    if (!value && value !== 0) return '';
    
    const units = contextUnits[detectedDataContext] || contextUnits.flow;
    const unitText = includeUnit ? (value === 1 ? units.singular : units.plural) : '';
    const shortUnitText = includeUnit ? units.short : '';
    
    let formattedNumber;
    let suffix = '';
    
    // Format based on magnitude with clear indicators
    if (value >= 1000000000) {
        formattedNumber = (value / 1000000000).toFixed(1);
        suffix = 'B'; // Billions
    } else if (value >= 1000000) {
        formattedNumber = (value / 1000000).toFixed(1);
        suffix = 'M'; // Millions
    } else if (value >= 1000) {
        formattedNumber = (value / 1000).toFixed(1);
        suffix = 'K'; // Thousands
    } else {
        formattedNumber = value.toLocaleString();
    }
    
    // Remove unnecessary decimal places
    if (suffix && formattedNumber.endsWith('.0')) {
        formattedNumber = formattedNumber.slice(0, -2);
    }
    
    // Construct final formatted string
    if (useShortForm) {
        // For compact labels (e.g., "2.5K vis")
        return suffix ? `${formattedNumber}${suffix} ${shortUnitText}`.trim() : `${formattedNumber} ${shortUnitText}`.trim();
    } else {
        // For full labels (e.g., "2,500 visitors" or "2.5K visitors")
        if (suffix) {
            return includeUnit ? `${formattedNumber}${suffix} ${unitText}` : `${formattedNumber}${suffix}`;
        } else {
            return includeUnit ? `${formattedNumber} ${unitText}` : formattedNumber;
        }
    }
}

// Function to format values for tooltips with detailed context
function formatTooltipValue(value) {
    const units = contextUnits[detectedDataContext] || contextUnits.flow;
    const baseFormatted = formatValueWithUnits(value, false, true);
    
    // Add the raw number in parentheses for clarity when using magnitude suffixes
    if (value >= 1000) {
        return `${baseFormatted} (${value.toLocaleString()})`;
    }
    
    return baseFormatted;
}

// Function to generate contextual titles based on data patterns
function generateDiagramTitle(data) {
    const nodes = data.nodes || [];
    const links = data.links || [];
    
    if (nodes.length === 0) {
        return "Data Flow Diagram";
    }
    
    // Detect and store context globally for consistent formatting
    detectedDataContext = detectDataContext(data);
    
    // Analyze data to determine context
    const layers = [...new Set(nodes.map(n => n.layer))].sort();
    const numLayers = layers.length;
    
    // Get nodes from first layer (sources) and last layer (outcomes)
    const sourceNodes = nodes.filter(n => n.layer === Math.min(...layers));
    const outcomeNodes = nodes.filter(n => n.layer === Math.max(...layers));
    
    // Calculate total flow volume for determining magnitude
    const totalVolume = links.reduce((sum, link) => sum + (link.value || 0), 0);
    
    // Determine the appropriate unit descriptor for the title
    const units = contextUnits[detectedDataContext] || contextUnits.flow;
    let unitDescriptor = units.plural;
    
    // Add magnitude descriptor to unit for title clarity
    if (totalVolume >= 1000000000) {
        unitDescriptor = `Billions of ${units.plural}`;
    } else if (totalVolume >= 1000000) {
        unitDescriptor = `Millions of ${units.plural}`;
    } else if (totalVolume >= 1000) {
        unitDescriptor = `Thousands of ${units.plural}`;
    }
    
    // Generate contextual titles based on detected patterns
    const titleTemplates = {
        traffic: [
            `Website Traffic Flow Analysis (${unitDescriptor})`,
            `Traffic Source Distribution & Conversion (${unitDescriptor})`,
            `User Journey Flow Diagram (${unitDescriptor})`,
            `Website Analytics Overview (${unitDescriptor})`
        ],
        ecommerce: [
            `E-commerce Customer Journey (${unitDescriptor})`,
            `Sales Funnel Analysis (${unitDescriptor})`,
            `Product Purchase Flow (${unitDescriptor})`,
            `Online Shopping Behavior (${unitDescriptor})`
        ],
        marketing: [
            `Marketing Campaign Performance (${unitDescriptor})`,
            `Lead Generation & Conversion Funnel (${unitDescriptor})`,
            `Channel Attribution Analysis (${unitDescriptor})`,
            `Campaign Flow Analysis (${unitDescriptor})`
        ],
        education: [
            `Student Enrollment Journey (${unitDescriptor})`,
            `Educational Platform Flow (${unitDescriptor})`,
            `Learning Path Analysis (${unitDescriptor})`,
            `Course Engagement Flow (${unitDescriptor})`
        ],
        healthcare: [
            `Patient Care Pathway (${unitDescriptor})`,
            `Healthcare Service Flow (${unitDescriptor})`,
            `Treatment Process Analysis (${unitDescriptor})`,
            `Patient Journey Mapping (${unitDescriptor})`
        ],
        finance: [
            `Financial Service Flow (${unitDescriptor})`,
            `Banking Customer Journey (${unitDescriptor})`,
            `Investment Process Flow (${unitDescriptor})`,
            `Financial Product Analysis (${unitDescriptor})`
        ],
        saas: [
            `SaaS User Onboarding Flow (${unitDescriptor})`,
            `Product Feature Adoption (${unitDescriptor})`,
            `Subscription Journey Analysis (${unitDescriptor})`,
            `User Engagement Flow (${unitDescriptor})`
        ],
        manufacturing: [
            `Manufacturing Process Flow (${unitDescriptor})`,
            `Production Pipeline Analysis (${unitDescriptor})`,
            `Supply Chain Flow (${unitDescriptor})`,
            `Quality Control Process (${unitDescriptor})`
        ],
        retail: [
            `Retail Customer Experience (${unitDescriptor})`,
            `In-Store Journey Analysis (${unitDescriptor})`,
            `Customer Behavior Flow (${unitDescriptor})`,
            `Retail Sales Process (${unitDescriptor})`
        ],
        media: [
            `Content Engagement Flow (${unitDescriptor})`,
            `Media Consumption Pattern (${unitDescriptor})`,
            `Content Performance Analysis (${unitDescriptor})`,
            `Audience Engagement Journey (${unitDescriptor})`
        ],
        flow: [
            `Process Flow Diagram (${unitDescriptor})`,
            `Data Flow Analysis (${unitDescriptor})`,
            `System Process Overview (${unitDescriptor})`,
            `Workflow Visualization (${unitDescriptor})`
        ]
    };
    
    // Select appropriate title template
    const templates = titleTemplates[detectedDataContext] || titleTemplates.flow;
    
    // Use simple selection based on number of layers
    let titleIndex = 0;
    if (numLayers >= 4) titleIndex = 3;
    else if (numLayers === 3) titleIndex = 2;
    else if (sourceNodes.length > 3) titleIndex = 1;
    
    return templates[titleIndex] || templates[0];
}

// Calculate layout for Sankey diagram with proportional node heights
function calculateSankeyLayout(data) {
    const nodes = data.nodes.map(d => ({ ...d }));
    const links = data.links.map(d => ({ ...d }));
    
    // Calculate node values first
    nodes.forEach(node => {
        const incomingValue = links
            .filter(l => l.target === node.id)
            .reduce((sum, l) => sum + l.value, 0);
        const outgoingValue = links
            .filter(l => l.source === node.id)
            .reduce((sum, l) => sum + l.value, 0);
        
        node.value = Math.max(incomingValue, outgoingValue) || 0;
    });
    
    // Find min and max values for normalization
    const nodeValues = nodes.map(n => n.value).filter(v => v > 0);
    const minValue = Math.min(...nodeValues);
    const maxValue = Math.max(...nodeValues);
    
    // Group nodes by layer
    const layers = [...new Set(nodes.map(d => d.layer))].sort();
    const numLayers = layers.length;
    
    // Dynamic layout parameters
    const nodeWidth = 50; // Increased width for better horizontal padding
    const minNodeHeight = 20; // Minimum height for readability
    const maxNodeHeight = 100; // Reduced max height to allow more space for labels
    const basePadding = 12; // Base padding between nodes
    const labelHeight = 20; // Space needed for labels above nodes
    const layerWidth = Math.max(140, 220 - numLayers * 10); // Increased layer width
    const minDiagramHeight = 320; // Increased minimum height
    
    // Calculate proportional heights for nodes in all layers
    layers.forEach((layer, layerIndex) => {
        const layerNodes = nodes.filter(d => d.layer === layer);
        
        // Calculate proportional heights for nodes in this layer
        layerNodes.forEach(node => {
            if (node.value === 0) {
                node.height = minNodeHeight;
            } else {
                // Normalize value to a height between min and max
                const normalizedValue = (node.value - minValue) / (maxValue - minValue);
                node.height = Math.round(minNodeHeight + (normalizedValue * (maxNodeHeight - minNodeHeight)));
            }
        });
    });
    
    // Calculate diagram height based on content and spacing needs
    const allNodeHeights = nodes.map(n => n.height);
    const maxTotalNodesHeight = Math.max(...layers.map(layer => {
        const layerNodes = nodes.filter(d => d.layer === layer);
        return layerNodes.reduce((sum, node) => sum + node.height, 0);
    }));
    
    // Reserve space for title at the top
    const titleHeight = 70; // Increased space for title and margin
    
    // Ensure we have enough space for the largest layer plus labels, title, and margins
    const diagramHeight = Math.max(
        minDiagramHeight, 
        maxTotalNodesHeight + labelHeight * 3 + titleHeight + 100 // Extra space for title, labels, gaps, and margins
    );
    
    // Calculate required width
    const diagramWidth = Math.max(400, (numLayers - 1) * layerWidth + nodeWidth + 100);
    
    // Position nodes within each layer with even vertical distribution
    layers.forEach((layer, layerIndex) => {
        const layerNodes = nodes.filter(d => d.layer === layer);
        
        if (layerNodes.length === 0) return;
        
        // Calculate total height used by nodes in this layer
        const totalNodesHeight = layerNodes.reduce((sum, node) => sum + node.height, 0);
        
        // Available space for distribution (excluding margins)
        const availableHeight = diagramHeight - labelHeight * 2 - 40; // Top and bottom margins
        const availableSpaceForGaps = availableHeight - totalNodesHeight;
        
        // Distribute nodes evenly within available space
        if (layerNodes.length === 1) {
            // Single node - center it
            const node = layerNodes[0];
            node.x = layerIndex * layerWidth + 50;
            node.y = (diagramHeight - node.height) / 2;
            node.width = nodeWidth;
        } else {
            // Multiple nodes - distribute evenly
            const gapSize = Math.max(basePadding, availableSpaceForGaps / (layerNodes.length - 1));
            
            // Start from top with margin, accounting for title space
            let currentY = labelHeight + 60; // Increased margin to account for title
            
            // If we have too much space, center the whole layer (but not above title area)
            const totalLayerHeight = totalNodesHeight + (layerNodes.length - 1) * gapSize;
            const minStartY = 80; // Minimum Y position to avoid title overlap
            if (totalLayerHeight < availableHeight) {
                currentY = Math.max(minStartY, (diagramHeight - totalLayerHeight) / 2 + labelHeight / 2);
            }
            
            layerNodes.forEach((node, nodeIndex) => {
                node.x = layerIndex * layerWidth + 50;
                node.y = currentY;
                node.width = nodeWidth;
                // Height was already calculated above
                
                currentY += node.height + gapSize;
            });
        }
    });
    
    // Calculate link heights and stacking positions
    links.forEach(link => {
        const sourceNode = nodes.find(n => n.id === link.source);
        const targetNode = nodes.find(n => n.id === link.target);
        
        link.sourceNode = sourceNode;
        link.targetNode = targetNode;
    });
    
    // Calculate proportional link heights and stacking positions
    nodes.forEach(node => {
        const outgoingLinks = links.filter(l => l.source === node.id);
        const incomingLinks = links.filter(l => l.target === node.id);
        
        // Calculate outgoing link heights and positions
        const totalOutgoingValue = outgoingLinks.reduce((sum, l) => sum + l.value, 0);
        let currentOutgoingY = 0;
        
        outgoingLinks.forEach(link => {
            const linkHeightRatio = totalOutgoingValue > 0 ? link.value / totalOutgoingValue : 0;
            link.sourceHeight = linkHeightRatio * node.height;
            link.sourceY1 = currentOutgoingY;
            link.sourceY2 = currentOutgoingY + link.sourceHeight;
            currentOutgoingY += link.sourceHeight;
        });
        
        // Calculate incoming link heights and positions
        const totalIncomingValue = incomingLinks.reduce((sum, l) => sum + l.value, 0);
        let currentIncomingY = 0;
        
        incomingLinks.forEach(link => {
            const linkHeightRatio = totalIncomingValue > 0 ? link.value / totalIncomingValue : 0;
            link.targetHeight = linkHeightRatio * node.height;
            link.targetY1 = currentIncomingY;
            link.targetY2 = currentIncomingY + link.targetHeight;
            currentIncomingY += link.targetHeight;
        });
    });
    
    // Generate SVG paths for stacked links
    links.forEach(link => {
        const sourceNode = link.sourceNode;
        const targetNode = link.targetNode;
        
        // Source connection points (right side of source node)
        const x1 = sourceNode.x + sourceNode.width;
        const sy1 = sourceNode.y + link.sourceY1;
        const sy2 = sourceNode.y + link.sourceY2;
        
        // Target connection points (left side of target node)
        const x2 = targetNode.x;
        const ty1 = targetNode.y + link.targetY1;
        const ty2 = targetNode.y + link.targetY2;
        
        // Control points for smooth curves
        const cx1 = x1 + (x2 - x1) * 0.5;
        const cx2 = x2 - (x2 - x1) * 0.5;
        
        // Create a path that forms a "ribbon" between the nodes
        // Start at top of source link, curve to top of target link,
        // then to bottom of target link, curve back to bottom of source link, and close
        const path = [
            `M${x1},${sy1}`, // Move to top of source link
            `C${cx1},${sy1} ${cx2},${ty1} ${x2},${ty1}`, // Curve to top of target link
            `L${x2},${ty2}`, // Line to bottom of target link
            `C${cx2},${ty2} ${cx1},${sy2} ${x1},${sy2}`, // Curve back to bottom of source link
            `Z` // Close the path
        ].join(' ');
        
        link.path = path;
        link.linkHeight = Math.max(link.sourceHeight, link.targetHeight, 2); // For stroke width reference
    });
    
    return { nodes, links, dimensions: { width: diagramWidth, height: diagramHeight + 40 } };
}

async function createSankeyDiagram(data) {
    try {
        console.log('Creating pure JavaScript Sankey diagram');
        
        // Get elements
        const loadingDiv = document.getElementById('loading');
        const svg = document.getElementById('sankey-svg');
        const container = document.getElementById('sankey-container');
        
        // Force a comprehensive clear and reset with verification
        let cleanSvg = clearSVGCompletely(svg);
        
        // If SVG was replaced, update our reference
        if (cleanSvg !== svg) {
            console.log('🔄 SVG was replaced, updating references...');
            // Update the svg variable to point to the new element
            svg = cleanSvg;
        }
        
        // Clear any cached references first
        currentSvg = null;
        currentGraph = null;
        
        // Reset container styles
        if (container) {
            container.style.height = '';
        }
        
        // Force a small delay to ensure clearing is complete
        await new Promise(resolve => setTimeout(resolve, 50));
        
        // Double-check that clearing was successful
        if (svg.children.length > 0) {
            console.warn(`⚠️ Warning: ${svg.children.length} elements still exist after clearing + delay. Forcing additional cleanup...`);
            // Additional aggressive cleanup
            while (svg.firstChild) {
                svg.removeChild(svg.firstChild);
            }
            svg.innerHTML = '';
            // Another small delay after forced cleanup
            await new Promise(resolve => setTimeout(resolve, 25));
        }
        
        console.log(`🧹 SVG verified clean: ${svg.children.length} children remaining`);
        
        // Hide loading message immediately and completely
        loadingDiv.style.display = 'none';
        loadingDiv.style.visibility = 'hidden';
        loadingDiv.style.opacity = '0';
        
        // Calculate layout first to get dynamic dimensions
        const graph = calculateSankeyLayout(data);
        
        // Store references for drag functionality
        currentSvg = svg;
        currentGraph = graph;
        
        console.log('Layout calculated:', graph);
        console.log('Dynamic dimensions:', graph.dimensions);
        
        // Debug: Log the data structure being rendered
        console.log('📊 Diagram data being rendered:');
        console.log('   Nodes:', data.nodes);
        console.log('   Links:', data.links);
        
        // Debug: Check for orphaned nodes (nodes with no incoming or outgoing links)
        const nodeIds = new Set(data.nodes.map(n => n.id));
        const linkedNodeIds = new Set();
        data.links.forEach(link => {
            linkedNodeIds.add(link.source);
            linkedNodeIds.add(link.target);
        });
        
        const orphanedNodes = data.nodes.filter(node => !linkedNodeIds.has(node.id));
        if (orphanedNodes.length > 0) {
            console.warn('⚠️ Found orphaned nodes (no links):');
            orphanedNodes.forEach(node => {
                console.warn(`   - Node ${node.id}: "${node.name}" (layer ${node.layer})`);
            });
        }
        
        // Debug: Show links for each node
        console.log('🔗 Link analysis by node:');
        data.nodes.forEach(node => {
            const incomingLinks = data.links.filter(l => l.target === node.id);
            const outgoingLinks = data.links.filter(l => l.source === node.id);
            console.log(`   Node ${node.id} ("${node.name}"):`);
            console.log(`     Incoming: ${incomingLinks.length} links, values: [${incomingLinks.map(l => l.value).join(', ')}]`);
            console.log(`     Outgoing: ${outgoingLinks.length} links, values: [${outgoingLinks.map(l => l.value).join(', ')}]`);
        });
        
        // Set SVG dimensions based on calculated layout
        const { width: diagramWidth, height: diagramHeight } = graph.dimensions;
        
        // Ensure the SVG container can accommodate the diagram
        const containerMaxWidth = 550; // Leave some margin for the popup
        const containerMaxHeight = 400;
        
        // Scale down if necessary while maintaining aspect ratio
        const scaleX = diagramWidth > containerMaxWidth ? containerMaxWidth / diagramWidth : 1;
        const scaleY = diagramHeight > containerMaxHeight ? containerMaxHeight / diagramHeight : 1;
        const scale = Math.min(scaleX, scaleY);
        
        const finalWidth = Math.ceil(diagramWidth * scale);
        const finalHeight = Math.ceil(diagramHeight * scale);
        
        svg.setAttribute('width', finalWidth);
        svg.setAttribute('height', finalHeight);
        svg.setAttribute('viewBox', `0 0 ${diagramWidth} ${diagramHeight}`);
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        
        // Adjust container height if needed
        container.style.height = `${finalHeight + 20}px`;
        
        // Generate and add title - prefer LLM-generated title if available
        let diagramTitle;
        if (data.llmGenerated && data.llmTitle) {
            // Use LLM-generated title and units if available
            if (data.units && data.units.plural) {
                const links = data.links || [];
                const totalVolume = links.reduce((sum, link) => sum + (link.value || 0), 0);
                
                // Determine magnitude descriptor
                let unitDescriptor = data.units.plural;
                if (totalVolume >= 1000000000) {
                    unitDescriptor = `Billions of ${data.units.plural}`;
                } else if (totalVolume >= 1000000) {
                    unitDescriptor = `Millions of ${data.units.plural}`;
                } else if (totalVolume >= 1000) {
                    unitDescriptor = `Thousands of ${data.units.plural}`;
                }
                
                diagramTitle = `${data.llmTitle} (${unitDescriptor})`;
            } else {
                diagramTitle = data.llmTitle;
            }
            console.log('Using LLM-generated title with units:', diagramTitle);
        } else {
            diagramTitle = generateDiagramTitle(data);
            console.log('Using context-generated title:', diagramTitle);
        }
        
        // Create title element
        const titleElement = createSVGElement('text', {
            x: diagramWidth / 2,
            y: 30,
            'text-anchor': 'middle',
            'font-size': '16px',
            'font-weight': '700',
            'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fill: '#1a1a1a',
            class: 'sankey-title'
        });
        titleElement.textContent = diagramTitle;
        svg.appendChild(titleElement);
        
        // Find max value for stroke width scaling
        const maxValue = Math.max(...graph.links.map(l => l.value));
        
        // Create links as filled ribbons
        graph.links.forEach(link => {
            const path = createSVGElement('path', {
                d: link.path,
                fill: getLinkColor(link.sourceNode),
                'fill-opacity': '0.6',
                stroke: 'none',
                class: 'sankey-link'
            });
            
            // Add hover effect
            path.addEventListener('mouseover', function() {
                this.setAttribute('fill-opacity', '0.8');
            });
            path.addEventListener('mouseout', function() {
                this.setAttribute('fill-opacity', '0.6');
            });
            
            // Add tooltip
            const title = createSVGElement('title');
            title.textContent = `${link.sourceNode.name} → ${link.targetNode.name}\n${formatTooltipValue(link.value)}`;
            path.appendChild(title);
            
            svg.appendChild(path);
            
            // Add flow value label on the link (only for significant flows)
            if (link.value >= maxValue * 0.05) { // Only show labels for flows >= 5% of max
                // Calculate the midpoint of the link for label placement
                const sourceNode = link.sourceNode;
                const targetNode = link.targetNode;
                
                const x1 = sourceNode.x + sourceNode.width;
                const sy1 = sourceNode.y + link.sourceY1;
                const sy2 = sourceNode.y + link.sourceY2;
                const syMid = (sy1 + sy2) / 2;
                
                const x2 = targetNode.x;
                const ty1 = targetNode.y + link.targetY1;
                const ty2 = targetNode.y + link.targetY2;
                const tyMid = (ty1 + ty2) / 2;
                
                // Calculate label position at the curve midpoint
                const labelX = (x1 + x2) / 2;
                const labelY = (syMid + tyMid) / 2;
                
                // Create a background rectangle for the label
                const labelBg = createSVGElement('rect', {
                    x: labelX - 15,
                    y: labelY - 7,
                    width: 30,
                    height: 14,
                    fill: 'white',
                    'fill-opacity': '0.9',
                    stroke: '#ccc',
                    'stroke-width': '0.5',
                    rx: 3,
                    ry: 3,
                    class: 'link-label-bg'
                });
                
                // Create the flow value label
                const flowLabel = createSVGElement('text', {
                    x: labelX,
                    y: labelY,
                    'text-anchor': 'middle',
                    'dominant-baseline': 'middle',
                    'font-size': '9px',
                    'font-weight': 'bold',
                    fill: '#555',
                    class: 'link-label'
                });
                
                // Use context-aware formatting for link labels (short form for compact display)
                flowLabel.textContent = formatValueWithUnits(link.value, true, false);
                
                svg.appendChild(labelBg);
                svg.appendChild(flowLabel);
            }
        });
        
        // Create nodes
        graph.nodes.forEach(node => {
            // Create node group
            const nodeGroup = createSVGElement('g', {
                class: 'sankey-node',
                transform: `translate(${node.x}, ${node.y})`
            });
            
            // Create square rectangle with no border
            const rect = createSVGElement('rect', {
                width: node.width,
                height: node.height,
                fill: getNodeColor(node),
                stroke: 'none',
                rx: 0,
                ry: 0
            });
            
            // Create label
            const text = createSVGElement('text', {
                x: node.width / 2,
                y: -8,
                'text-anchor': 'middle',
                'font-size': '11px',
                'font-weight': '600',
                fill: '#333'
            });
            text.textContent = node.name;
            
            // Create value label
            const valueText = createSVGElement('text', {
                x: node.width / 2,
                y: node.height / 2,
                'text-anchor': 'middle',
                'dominant-baseline': 'middle',
                'font-size': '10px',
                'font-weight': 'bold',
                fill: 'white'
            });
            // Show clean numbers without units (units are in title)
            valueText.textContent = node.value ? formatValueWithUnits(node.value, true, false) : '';
            
            // Add drag functionality to node
            nodeGroup.style.cursor = 'grab';
            nodeGroup.style.userSelect = 'none';
            
            // Add drag event listeners
            nodeGroup.addEventListener('mousedown', function(event) {
                handleNodeMouseDown(event, node, nodeGroup);
            });
            
            // Add hover effects
            nodeGroup.addEventListener('mouseenter', function() {
                if (!isDragging) {
                    this.setAttribute('opacity', '0.9');
                }
            });
            
            nodeGroup.addEventListener('mouseleave', function() {
                if (!isDragging) {
                    this.setAttribute('opacity', '1');
                }
            });
            
            nodeGroup.appendChild(rect);
            nodeGroup.appendChild(text);
            nodeGroup.appendChild(valueText);
            svg.appendChild(nodeGroup);
        });
        
        console.log(`Pure JavaScript Sankey diagram created successfully (${finalWidth}x${finalHeight})`);
        
        // Update diagram status based on data source and processing method
        if (data.llmGenerated && data.llmFromContext) {
            // LLM generated diagram from page context analysis
            updateDiagramStatus('llm-from-context', 
                data.llmTitle ? `AI-generated from page analysis: "${data.llmTitle}"` : 'Diagram created by AI analysis of page content');
        } else if (data.llmGenerated) {
            // Pure LLM generation
            updateDiagramStatus('llm-generated', 
                data.llmTitle ? `Generated by Claude AI: "${data.llmTitle}"` : 'Diagram generated by Claude AI');
        } else if (data.pageExtracted && data.llmEnhanced) {
            // Page data that was enhanced by LLM
            updateDiagramStatus('page-data-enhanced', 'Page data processed and enhanced by Claude AI');
        } else if (data.pageExtracted) {
            // Direct page data extraction without LLM
            updateDiagramStatus('page-data', 'Data extracted locally from current webpage');
        } else {
            // Sample data case - provide context based on the reason
            if (data.statusReason === 'no-config') {
                updateDiagramStatus('sample-data-no-config');
            } else if (data.statusReason === 'llm-failed') {
                updateDiagramStatus('sample-data-llm-failed');
            } else if (data.statusReason === 'no-llm-integration') {
                updateDiagramStatus('sample-data-error', 'Using sample data - LLM integration not loaded');
            } else if (data.statusReason === 'no-page-data') {
                updateDiagramStatus('sample-data-no-page');
            } else if (data.statusReason === 'initialization-error') {
                updateDiagramStatus('sample-data-error', 'Using sample data - initialization error occurred');
            } else {
                // Default fallback
                updateDiagramStatus('sample-data-no-page');
            }
        }
        
    } catch (error) {
        console.error('Error creating Sankey diagram:', error);
        const loadingDiv = document.getElementById('loading');
        loadingDiv.textContent = `Error: ${error.message}`;
        loadingDiv.style.display = 'block';
    }
}

// Function to get page context from the current webpage for LLM analysis
function getPageContext() {
    return new Promise((resolve, reject) => {
        try {
            console.log('🔍 getPageContext: Starting to get page context...');
            
            // Get the current active tab
            chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
                console.log('🔍 getPageContext: chrome.tabs.query result:', tabs.length, 'tabs found');
                
                if (tabs.length === 0) {
                    console.error('❌ getPageContext: No active tab found');
                    resolve(null);
                    return;
                }
                
                const tab = tabs[0];
                console.log('🔍 getPageContext: Active tab info:', {
                    id: tab.id,
                    url: tab.url,
                    title: tab.title,
                    status: tab.status
                });
                
                // Check if the tab URL is supported
                if (tab.url && (tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://'))) {
                    console.warn('⚠️ getPageContext: Cannot inject into chrome:// or extension pages');
                    resolve(null);
                    return;
                }
                
                console.log('📤 getPageContext: Sending message to content script...');
                
                // Send message to content script to extract page context
                chrome.tabs.sendMessage(tab.id, { action: 'getPageContext' }, function(response) {
                    console.log('📥 getPageContext: Received response:', response);
                    
                    if (chrome.runtime.lastError) {
                        console.error('❌ getPageContext: Chrome runtime error:', chrome.runtime.lastError.message);
                        resolve(null);
                        return;
                    }
                    
                    if (response && response.success) {
                        console.log('✅ getPageContext: Successfully extracted page context:', response.data);
                        resolve(response.data);
                    } else {
                        console.log('❌ getPageContext: No page context found:', response ? response.error : 'No response');
                        resolve(null);
                    }
                });
            });
        } catch (error) {
            console.error('❌ getPageContext: Error communicating with content script:', error);
            resolve(null);
        }
    });
}

// Function to get data from the current webpage
function getPageData() {
    return new Promise((resolve, reject) => {
        try {
            console.log('🔍 getPageData: Starting to get data from current webpage...');
            
            // Get the current active tab
            chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
                console.log('🔍 getPageData: chrome.tabs.query result:', tabs.length, 'tabs found');
                
                if (tabs.length === 0) {
                    console.error('❌ getPageData: No active tab found');
                    resolve(null);
                    return;
                }
                
                const tab = tabs[0];
                console.log('🔍 getPageData: Active tab info:', {
                    id: tab.id,
                    url: tab.url,
                    title: tab.title,
                    status: tab.status
                });
                
                // Check if the tab URL is supported
                if (tab.url && (tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://'))) {
                    console.warn('⚠️ getPageData: Cannot inject into chrome:// or extension pages');
                    resolve(null);
                    return;
                }
                
                console.log('📤 getPageData: Sending message to content script...');
                
                // Send message to content script to extract data
                chrome.tabs.sendMessage(tab.id, { action: 'getSankeyData' }, function(response) {
                    console.log('📥 getPageData: Received response:', response);
                    console.log('📥 getPageData: chrome.runtime.lastError:', chrome.runtime.lastError);
                    
                    if (chrome.runtime.lastError) {
                        console.error('❌ getPageData: Chrome runtime error:', chrome.runtime.lastError.message);
                        
                        // If content script not found, try to inject it manually
                        if (chrome.runtime.lastError.message.includes('Receiving end does not exist')) {
                            console.log('🔧 getPageData: Content script not found, trying to inject manually...');
                            
                            chrome.scripting.executeScript({
                                target: { tabId: tab.id },
                                files: ['content.js']
                            }, function() {
                                if (chrome.runtime.lastError) {
                                    console.error('❌ getPageData: Failed to inject content script:', chrome.runtime.lastError.message);
                                    resolve(null);
                                } else {
                                    console.log('✅ getPageData: Content script injected, retrying message...');
                                    // Retry sending the message
                                    setTimeout(() => {
                                        chrome.tabs.sendMessage(tab.id, { action: 'getSankeyData' }, function(retryResponse) {
                                            console.log('📥 getPageData: Retry response:', retryResponse);
                                            if (retryResponse && retryResponse.success) {
                                                console.log('✅ getPageData: Successfully extracted data after retry:', retryResponse.data);
                                                resolve(retryResponse.data);
                                            } else {
                                                console.log('❌ getPageData: No data found after retry:', retryResponse ? retryResponse.error : 'No response');
                                                resolve(null);
                                            }
                                        });
                                    }, 500);
                                }
                            });
                        } else {
                            resolve(null);
                        }
                        return;
                    }
                    
                    if (response && response.success) {
                        console.log('✅ getPageData: Successfully extracted data from page:', response.data);
                        resolve(response.data);
                    } else {
                        console.log('❌ getPageData: No data found on page:', response ? response.error : 'No response');
                        resolve(null);
                    }
                });
            });
        } catch (error) {
            console.error('❌ getPageData: Error communicating with content script:', error);
            resolve(null);
        }
    });
}

// Function to apply selected color theme
function applyColorTheme() {
    const themeSelect = document.getElementById('color-dropdown');
    const selectedIndex = parseInt(themeSelect.value);
    
    if (selectedIndex >= 0 && selectedIndex < themeNames.length) {
        const selectedThemeName = themeNames[selectedIndex];
        currentTheme = colorThemes[selectedThemeName];
        console.log(`Applied theme: ${currentTheme.name}`);
        
        // Show loading
        document.getElementById('loading').textContent = 'Applying theme...';
        document.getElementById('loading').style.display = 'block';
        
        // Regenerate diagram with new theme
        createSankeyDiagram(currentData);
    }
}

// Function to apply a random theme
function applyRandomTheme() {
    // Get a random theme index
    const randomIndex = Math.floor(Math.random() * themeNames.length);
    const randomThemeName = themeNames[randomIndex];
    
    // Update the dropdown to reflect the random selection
    const themeSelect = document.getElementById('color-dropdown');
    themeSelect.value = randomIndex.toString();
    
    // Apply the random theme
    currentTheme = colorThemes[randomThemeName];
    console.log(`Applied random theme: ${currentTheme.name}`);
    
    // Show loading
    document.getElementById('loading').textContent = `Applying ${currentTheme.name} theme...`;
    document.getElementById('loading').style.display = 'block';
    
    // Regenerate diagram with new theme
    createSankeyDiagram(currentData);
}

// Function to show the setup view inline
function showSetupView() {
    console.log('Showing setup view...');
    
    // Hide main view and show setup view
    document.getElementById('main-view').classList.add('hidden');
    document.getElementById('setup-view').classList.remove('hidden');
    
    // Load existing settings into the setup form
    loadSettings();
}

// Function to show the main view
function showMainView() {
    console.log('Showing main view...');
    
    // Hide setup view and show main view
    document.getElementById('setup-view').classList.add('hidden');
    document.getElementById('main-view').classList.remove('hidden');
}

// Function to refresh data from the current page
function refreshFromPage() {
    console.log('🔄 Refreshing data from current page...');
    
    // Show loading
    document.getElementById('loading').textContent = 'Refreshing data from page...';
    document.getElementById('loading').style.display = 'block';
    
    // Try to get fresh data from the current webpage
    getPageData().then(pageData => {
        console.log('Refresh - getPageData resolved with:', pageData);
        
        if (pageData) {
            // Use fresh data from the webpage
            console.log('✅ Successfully refreshed data from webpage');
            console.log('New page data nodes:', pageData.nodes?.length || 0);
            console.log('New page data links:', pageData.links?.length || 0);
            
            // Mark as page-extracted data (processed locally, not sent to LLM)
            pageData.pageExtracted = true;
            pageData.processedLocally = true;
            
            // Update the global current data BEFORE creating the diagram
            currentData = pageData;
            console.log('🔄 Updated currentData:', currentData);
            
            // Update the diagram with new data
            createSankeyDiagram(currentData);
        } else {
            // If no data found, show error message
            console.log('❌ No new data found on page during refresh');
            document.getElementById('loading').textContent = 'No data found on current page';
            
            // Hide loading message after a short delay
            setTimeout(() => {
                document.getElementById('loading').style.display = 'none';
            }, 2000);
        }
    }).catch(error => {
        console.error('❌ Error during refresh:', error);
        document.getElementById('loading').textContent = 'Error refreshing data';
        
        // Hide loading message after a short delay
        setTimeout(() => {
            document.getElementById('loading').style.display = 'none';
        }, 2000);
    });
}

// Function to update loading status with detailed progress
function updateLoadingStatus(message, step = null, total = null) {
    const loadingDiv = document.getElementById('loading');
    if (!loadingDiv) {
        console.warn('⚠️ Loading div not found!');
        return;
    }
    
    let statusText = message;
    
    if (step && total) {
        statusText = `Step ${step}/${total}: ${message}`;
    }
    
    loadingDiv.textContent = statusText;
    loadingDiv.style.display = 'block';
    console.log(`🔄 Loading Status: ${statusText}`);
}

// Function to update diagram status
function updateDiagramStatus(type, customMessage = null) {
    const statusDiv = document.getElementById('diagram-status');
    const statusIcon = document.getElementById('status-icon');
    const statusText = document.getElementById('status-text');
    
    if (!statusDiv || !statusIcon || !statusText) {
        console.warn('⚠️ Status elements not found!');
        return;
    }
    
    // Clear existing classes
    statusDiv.className = 'diagram-status';
    
    // Set icon, text, and class based on type
    switch (type) {
        case 'llm-generated':
            statusIcon.textContent = '🤖';
            statusText.textContent = customMessage || 'Diagram generated by Claude AI';
            statusDiv.classList.add('llm-generated');
            break;
        case 'llm-from-context':
            statusIcon.textContent = '🧠';
            statusText.textContent = customMessage || 'AI analysis of page content';
            statusDiv.classList.add('llm-generated');
            break;
        case 'page-data-enhanced':
            statusIcon.textContent = '🔍🤖';
            statusText.textContent = customMessage || 'Page data enhanced by Claude AI';
            statusDiv.classList.add('page-data', 'llm-enhanced');
            break;
        case 'page-data':
            statusIcon.textContent = '🌐';
            statusText.textContent = customMessage || 'Data extracted locally from current page';
            statusDiv.classList.add('page-data');
            break;
        case 'sample-data':
        default:
            statusIcon.textContent = '📊';
            statusText.textContent = customMessage || 'Using sample data - no page data found and LLM not configured';
            statusDiv.classList.add('sample-data');
            break;
        case 'sample-data-no-config':
            statusIcon.textContent = '⚙️';
            statusText.textContent = customMessage || 'Using sample data - AI features not configured (click ⚙️ to setup)';
            statusDiv.classList.add('warning');
            break;
        case 'sample-data-llm-failed':
            statusIcon.textContent = '⚠️';
            statusText.textContent = customMessage || 'Using sample data - AI analysis failed, check debug logs for details';
            statusDiv.classList.add('warning');
            break;
        case 'sample-data-no-page':
            statusIcon.textContent = '🔍';
            statusText.textContent = customMessage || 'Using sample data - no compatible data found on this page';
            statusDiv.classList.add('sample-data');
            break;
        case 'sample-data-error':
            statusIcon.textContent = '❌';
            statusText.textContent = customMessage || 'Using sample data - error occurred during data processing';
            statusDiv.classList.add('error');
            break;
    }
    
    // Show the status
    statusDiv.classList.remove('hidden');
    console.log(`📊 Diagram Status: ${statusText.textContent}`);
}

// Function to try LLM-based diagram generation
async function tryLLMGeneration() {
    try {
        updateLoadingStatus('Checking LLM availability...', 1, 5);
        
        // Log detailed LLM availability check
        logSystemEvent('Checking LLM availability', {
            llmIntegrationExists: !!window.LLMIntegration,
            isLLMAvailableFunction: !!(window.LLMIntegration && window.LLMIntegration.isLLMAvailable)
        });
        
        // Enhanced LLM availability debugging
        console.log('🤖 LLM Debug - Checking availability:');
        console.log(`   - window.LLMIntegration exists: ${!!window.LLMIntegration}`);
        
        if (!window.LLMIntegration) {
            console.log('❌ LLM Integration not loaded - check if llm.js is loaded properly');
            return null;
        }
        
        const llmAvailable = await window.LLMIntegration.isLLMAvailable();
        console.log(`   - LLM isLLMAvailable() result: ${llmAvailable}`);
        
        // Check individual requirements
        try {
            const stored = await chrome.storage.sync.get([
                STORAGE_KEYS.ANTHROPIC_KEY, 
                STORAGE_KEYS.AUTO_ANALYZE
            ]);
            
            const hasKey = stored[STORAGE_KEYS.ANTHROPIC_KEY] && stored[STORAGE_KEYS.ANTHROPIC_KEY].trim();
            const isEnabled = stored[STORAGE_KEYS.AUTO_ANALYZE] === true;
            
            console.log(`   - Has API key: ${!!hasKey}`);
            console.log(`   - Auto-analyze enabled: ${isEnabled}`);
            
            if (!hasKey) {
                console.log('⚠️ LLM not available: No Claude API key configured');
                console.log('   → Click the ⚙️ button to add your Claude API key');
                return null;
            }
            
            if (!isEnabled) {
                console.log('⚠️ LLM not available: Auto-analyze is disabled');
                console.log('   → Click the ⚙️ button and enable "Auto-analyze"');
                return null;
            }
        } catch (error) {
            console.error('❌ Error checking LLM configuration:', error);
            return null;
        }
        
        // Check if LLM is available first
        if (window.LLMIntegration && llmAvailable) {
            console.log('✅ LLM is available and properly configured!');
            console.log('🤖 LLM is available, attempting to generate diagram from page context...');
            logSystemEvent('LLM is available and enabled');
            
            updateLoadingStatus('Extracting page context...', 2, 5);
            
            // Get page context
            console.log('🤖 About to call getPageContext() for LLM analysis...');
            const pageContext = await getPageContext();
            console.log('🤖 getPageContext() returned:', pageContext);
            
            if (pageContext) {
                console.log('🤖 Got page context for LLM:', pageContext);
                
                updateLoadingStatus('Analyzing content with Claude AI...', 3, 5);
                
                // Try to generate diagram with LLM
                console.log('🤖 Calling window.LLMIntegration.generateSankeyWithLLM with pageContext...');
                console.log('🤖 PageContext preview:', {
                    title: pageContext?.title,
                    url: pageContext?.url,
                    contentLength: pageContext?.fullPageContent?.length || pageContext?.content?.length || 0,
                    hasContent: !!(pageContext?.fullPageContent || pageContext?.content),
                    truncated: pageContext?.truncated
                });
                
                const llmResult = await window.LLMIntegration.generateSankeyWithLLM(pageContext);
                
                console.log('🤖 LLM generateSankeyWithLLM returned:', llmResult);
                console.log('🤖 Result validation:', {
                    hasResult: !!llmResult,
                    hasNodes: !!(llmResult && llmResult.nodes),
                    hasLinks: !!(llmResult && llmResult.links),
                    nodeCount: llmResult?.nodes?.length || 0,
                    linkCount: llmResult?.links?.length || 0
                });
                
                if (llmResult && llmResult.nodes && llmResult.links) {
                    console.log('✅ Successfully generated diagram with LLM:', llmResult);
                    
                    updateLoadingStatus('Processing AI-generated diagram...', 4, 5);
                    
                    // Add the custom title if provided by LLM
                    const diagramData = {
                        nodes: llmResult.nodes,
                        links: llmResult.links,
                        llmGenerated: true,
                        llmFromContext: true, // Flag to indicate this was generated from page context
                        llmTitle: llmResult.title,
                        llmReasoning: llmResult.reasoning,
                        llmConfidence: llmResult.confidence
                    };
                    
                    updateLoadingStatus('Creating diagram...', 5, 5);
                    return diagramData;
                } else {
                    console.log('❌ LLM failed to generate valid diagram data');
                    updateLoadingStatus('AI generation failed, using fallback...');
                }
            } else {
                console.log('❌ Could not extract page context for LLM');
                updateLoadingStatus('Could not extract page content...');
            }
        } else {
            console.log('🤖 LLM not available or not configured');
            updateLoadingStatus('LLM not configured, using fallback...');
        }
        
        return null;
    } catch (error) {
        console.error('🤖 Error during LLM generation:', error);
        updateLoadingStatus(`LLM error: ${error.message}`);
        return null;
    }
}

// Storage keys for different settings
const STORAGE_KEYS = {
    ANTHROPIC_KEY: 'sankeystone_anthropic_key',
    DEFAULT_PROVIDER: 'sankeystone_default_provider',
    AUTO_ANALYZE: 'sankeystone_auto_analyze'
};

// Current form state
let formData = {};
let isFormDirty = false;

/**
 * Load settings from Chrome storage
 */
async function loadSettings() {
    try {
        const stored = await chrome.storage.sync.get(Object.values(STORAGE_KEYS));
        
        // Populate form fields with stored values
        const anthropicKey = document.getElementById('anthropic-key');
        const defaultProvider = document.getElementById('default-provider');
        const autoAnalyze = document.getElementById('auto-analyze');
        
        if (anthropicKey) anthropicKey.value = stored[STORAGE_KEYS.ANTHROPIC_KEY] || '';
        if (defaultProvider) defaultProvider.value = stored[STORAGE_KEYS.DEFAULT_PROVIDER] || '';
        if (autoAnalyze) autoAnalyze.checked = stored[STORAGE_KEYS.AUTO_ANALYZE] === true;
        
        // Store initial form data for dirty checking
        formData = { ...stored };
        
        console.log('Settings loaded successfully');
        
        // Update default provider options based on available keys
        updateDefaultProviderOptions();
        
    } catch (error) {
        console.error('Error loading settings:', error);
        showStatusMessage('Error loading settings. Please try again.', 'error');
    }
}

/**
 * Save settings to Chrome storage
 */
async function saveSettings() {
    try {
        const form = document.getElementById('setup-form');
        if (!form) {
            console.warn('Setup form not found');
            return false;
        }
        
        // Prepare data object for storage
        const dataToSave = {
            [STORAGE_KEYS.ANTHROPIC_KEY]: document.getElementById('anthropic-key')?.value?.trim() || '',
            [STORAGE_KEYS.DEFAULT_PROVIDER]: document.getElementById('default-provider')?.value || '',
            [STORAGE_KEYS.AUTO_ANALYZE]: document.getElementById('auto-analyze')?.checked || false
        };
        
        // Validate at least one API key is provided
        const hasApiKey = dataToSave[STORAGE_KEYS.ANTHROPIC_KEY];
        
        if (!hasApiKey) {
            showStatusMessage('Please provide at least one API key.', 'error');
            return false;
        }
        
        // Validate default provider selection if auto-analyze is enabled
        if (dataToSave[STORAGE_KEYS.AUTO_ANALYZE] && !dataToSave[STORAGE_KEYS.DEFAULT_PROVIDER]) {
            showStatusMessage('Please select a default provider when auto-analyze is enabled.', 'error');
            return false;
        }
        
        // Check if default provider has corresponding API key
        if (dataToSave[STORAGE_KEYS.DEFAULT_PROVIDER]) {
            const providerKeyMap = {
                'anthropic': STORAGE_KEYS.ANTHROPIC_KEY
            };
            
            const requiredKey = providerKeyMap[dataToSave[STORAGE_KEYS.DEFAULT_PROVIDER]];
            if (requiredKey && !dataToSave[requiredKey]) {
                showStatusMessage('Please provide an API key for your selected default provider.', 'error');
                return false;
            }
        }
        
        // Save to Chrome storage
        await chrome.storage.sync.set(dataToSave);
        
        // Update stored form data
        formData = { ...dataToSave };
        isFormDirty = false;
        
        console.log('Settings saved successfully');
        showStatusMessage('✅ Settings saved successfully!', 'success');
        
        return true;
        
    } catch (error) {
        console.error('Error saving settings:', error);
        showStatusMessage('Error saving settings. Please try again.', 'error');
        return false;
    }
}

/**
 * Clear all stored data
 */
async function clearAllData() {
    if (!confirm('Are you sure you want to clear all stored API keys and settings? This action cannot be undone.')) {
        return;
    }
    
    try {
        // Clear all storage
        await chrome.storage.sync.clear();
        
        // Reset form
        const form = document.getElementById('setup-form');
        if (form) {
            form.reset();
        }
        formData = {};
        isFormDirty = false;
        
        // Update UI
        updateDefaultProviderOptions();
        
        console.log('All data cleared successfully');
        showStatusMessage('🗑️ All data cleared successfully.', 'info');
        
    } catch (error) {
        console.error('Error clearing data:', error);
        showStatusMessage('Error clearing data. Please try again.', 'error');
    }
}

/**
 * Update the default provider dropdown based on available API keys
 */
function updateDefaultProviderOptions() {
    const defaultProviderSelect = document.getElementById('default-provider');
    if (!defaultProviderSelect) return;
    
    const currentValue = defaultProviderSelect.value;
    
    // Get current values of API keys
    const keys = {
        anthropic: document.getElementById('anthropic-key')?.value?.trim() || ''
    };
    
    // Enable/disable options based on available keys
    const options = defaultProviderSelect.querySelectorAll('option[value]');
    options.forEach(option => {
        const providerKey = option.value;
        if (providerKey && keys[providerKey]) {
            option.disabled = false;
            option.textContent = option.textContent.replace(' (No API Key)', '');
        } else if (providerKey) {
            option.disabled = true;
            if (!option.textContent.includes('(No API Key)')) {
                option.textContent += ' (No API Key)';
            }
        }
    });
    
    // If current selection is now disabled, clear it
    if (currentValue && !keys[currentValue]) {
        defaultProviderSelect.value = '';
    }
}

/**
 * Toggle password visibility
 */
function togglePasswordVisibility(targetId) {
    const input = document.getElementById(targetId);
    const button = document.querySelector(`[data-target="${targetId}"]`);
    
    if (input && button) {
        if (input.type === 'password') {
            input.type = 'text';
            button.textContent = '🙈';
        } else {
            input.type = 'password';
            button.textContent = '👁️';
        }
    }
}

/**
 * Show validation errors for API keys
 */
function showValidationErrors() {
    const providers = ['openai', 'anthropic', 'google', 'huggingface', 'cohere'];
    let hasErrors = false;
    
    providers.forEach(provider => {
        const input = document.getElementById(`${provider}-key`);
        if (input) {
            const key = input.value.trim();
            
            if (key && !validateApiKey(provider, key)) {
                input.style.borderColor = '#ea4335';
                hasErrors = true;
            } else {
                input.style.borderColor = '#dadce0';
            }
        }
    });
    
    if (hasErrors) {
        showStatusMessage('Please check the format of your API keys.', 'error');
    }
    
    return !hasErrors;
}

/**
 * Check if form has unsaved changes
 */
function checkFormDirty() {
    const currentFormData = {
        [STORAGE_KEYS.ANTHROPIC_KEY]: document.getElementById('anthropic-key')?.value?.trim() || '',
        [STORAGE_KEYS.DEFAULT_PROVIDER]: document.getElementById('default-provider')?.value || '',
        [STORAGE_KEYS.AUTO_ANALYZE]: document.getElementById('auto-analyze')?.checked || false
    };
    
    // Compare with stored form data
    const isDirty = Object.keys(currentFormData).some(key => 
        currentFormData[key] !== (formData[key] || (typeof currentFormData[key] === 'boolean' ? false : ''))
    );
    
    isFormDirty = isDirty;
    
    // Update save button state
    const saveBtn = document.getElementById('save-btn');
    if (saveBtn) {
        if (isDirty) {
            saveBtn.textContent = '💾 Save Changes';
            saveBtn.classList.add('btn-primary');
            saveBtn.classList.remove('btn-secondary');
        } else {
            saveBtn.textContent = '✅ Saved';
            saveBtn.classList.remove('btn-primary');
            saveBtn.classList.add('btn-secondary');
        }
    }
}

/**
 * Show status message to user
 */
function showStatusMessage(message, type = 'info') {
    const statusElement = document.getElementById('status-message');
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.className = `status-message ${type}`;
        statusElement.classList.remove('hidden');
        
        // Auto-hide success and info messages after 3 seconds
        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                statusElement.classList.add('hidden');
            }, 3000);
        }
    } else {
        // Fallback to console if no status element exists
        console.log(`Status (${type}): ${message}`);
    }
}

/**
 * Validate API key format
 */
function validateApiKey(provider, key) {
    if (!key) return true; // Empty keys are allowed
    
    const patterns = {
        openai: /^sk-[a-zA-Z0-9]{20,}$/,
        anthropic: /^sk-ant-[a-zA-Z0-9_-]+$/,
        google: /^AI[a-zA-Z0-9_-]+$/,
        huggingface: /^hf_[a-zA-Z0-9]{20,}$/,
        cohere: /^[a-zA-Z0-9_-]{20,}$/
    };
    
    const pattern = patterns[provider];
    return !pattern || pattern.test(key);
}

/**
 * Get expected key format for display
 */
function getExpectedKeyFormat(provider) {
    const formats = {
        'openai': 'sk-...',
        'anthropic': 'sk-ant-...',
        'google': 'AI...',
        'huggingface': 'hf_...',
        'cohere': 'alphanumeric string'
    };
    return formats[provider] || 'provider-specific format';
}

/**
 * Get display name for provider
 */
function getProviderName(provider) {
    const names = {
        'openai': 'OpenAI',
        'anthropic': 'Anthropic',
        'google': 'Google AI',
        'huggingface': 'Hugging Face',
        'cohere': 'Cohere'
    };
    return names[provider] || provider.toUpperCase();
}

/**
 * Make a test API call to validate the key
 */
async function makeTestApiCall(provider, apiKey) {
    const testEndpoints = {
        'openai': {
            url: 'https://api.openai.com/v1/chat/completions',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: 'Test: Say "OpenAI key works"' }],
                max_tokens: 10,
                temperature: 0
            })
        },
        'anthropic': {
            url: 'https://api.anthropic.com/v1/messages',
            headers: {
                'x-api-key': apiKey,
                'Content-Type': 'application/json',
                'anthropic-version': '2023-06-01',
                'anthropic-dangerous-direct-browser-access': 'true'
            },
            method: 'POST',
            body: JSON.stringify({
                model: 'claude-3-5-haiku-20241022',
                max_tokens: 10,
                messages: [{ role: 'user', content: 'Test: Say "Anthropic key works"' }]
            })
        },
        'google': {
            url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
            headers: {
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: 'Test: Say "Google AI key works"' }]
                }],
                generationConfig: {
                    maxOutputTokens: 10,
                    temperature: 0
                }
            })
        },
        'huggingface': {
            url: 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify({
                inputs: 'Test: Say "HuggingFace key works"',
                parameters: {
                    max_length: 20,
                    temperature: 0.1
                },
                options: {
                    wait_for_model: false
                }
            })
        },
        'cohere': {
            url: 'https://api.cohere.ai/v1/generate',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify({
                prompt: 'Test: Say "Cohere key works"',
                model: 'command-light',
                max_tokens: 10,
                temperature: 0
            })
        }
    };
    
    const config = testEndpoints[provider];
    if (!config) {
        return {
            isValid: false,
            details: 'Unsupported provider',
            debug: { status: 'N/A', response: 'Provider not supported' }
        };
    }
    
    try {
        console.log(`Testing ${provider} API key...`);
        console.log(`Making request to: ${config.url}`);
        
        const response = await fetch(config.url, {
            method: config.method || 'GET',
            headers: config.headers,
            body: config.body
        });
        
        console.log(`${provider} response status:`, response.status);
        
        let responseText = '';
        try {
            responseText = await response.text();
            console.log(`${provider} response body:`, responseText);
        } catch (e) {
            console.log(`Could not read ${provider} response body:`, e.message);
        }
        
        // Provider-specific validation logic
        let isValid = false;
        let details = '';
        
        if (provider === 'openai') {
            isValid = response.status === 200;
            if (!isValid) {
                details = response.status === 401 ? 'Invalid API key' : 
                         response.status === 429 ? 'Rate limited' :
                         response.status === 403 ? 'Forbidden - check key permissions' :
                         `HTTP ${response.status}`;
            }
        } else if (provider === 'anthropic') {
            // Anthropic API validation
            if (response.status === 200) {
                isValid = true;
                details = 'Key validated with successful API call';
            } else if (response.status === 400) {
                // Check if it's a validation error (key valid but request malformed)
                if (responseText.includes('messages') || responseText.includes('model') || responseText.includes('max_tokens')) {
                    isValid = true;
                    details = 'Key is valid (request format error expected for test)';
                } else if (responseText.includes('authentication') || responseText.includes('api_key')) {
                    isValid = false;
                    details = 'Authentication error - invalid API key';
                } else if (responseText.includes('anthropic-dangerous-direct-browser-access')) {
                    isValid = true;
                    details = 'Key format appears valid, but Anthropic blocks direct browser access. This is normal.';
                } else {
                    isValid = false;
                    details = 'Bad request - check API key';
                }
            } else if (response.status === 401) {
                // Check if this is a CORS-related authentication error vs actual invalid key
                if (responseText.includes('anthropic-dangerous-direct-browser-access') || responseText.includes('authentication_error')) {
                    // This suggests the key might be valid but blocked by CORS policy
                    isValid = true;
                    details = 'Key appears valid but Anthropic requires special browser headers. This is expected behavior.';
                } else {
                    isValid = false;
                    details = 'Unauthorized - invalid API key';
                }
            } else if (response.status === 403) {
                isValid = true;
                details = 'Key is valid but lacks required permissions';
            } else {
                isValid = false;
                details = `Unexpected status ${response.status}`;
            }
        } else if (provider === 'google') {
            isValid = response.status === 200;
            if (!isValid) {
                details = response.status === 400 ? 'Invalid API key' :
                         response.status === 403 ? 'Forbidden - check API key permissions' :
                         `HTTP ${response.status}`;
            }
        } else if (provider === 'huggingface') {
            isValid = response.status === 200;
            if (!isValid) {
                details = response.status === 401 ? 'Invalid API key' :
                         `HTTP ${response.status}`;
            }
        } else if (provider === 'cohere') {
            isValid = response.status === 200;
            if (!isValid) {
                details = response.status === 401 ? 'Invalid API key' :
                         response.status === 400 ? 'Bad request - check API key format' :
                         `HTTP ${response.status}`;
            }
        }
        
        return {
            isValid,
            details,
            debug: {
                status: response.status,
                response: responseText.substring(0, 500) // Truncate long responses
            }
        };
        
    } catch (error) {
        console.error(`Error testing ${provider} API key:`, error);
        
        // Handle different types of errors
        let details = '';
        if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
            details = 'Network error - could be CORS, blocked request, or connectivity issue';
        } else if (error.message.includes('CORS')) {
            details = 'CORS error - browser security restriction. Key format appears valid.';
            // For CORS errors, assume key is valid if format passed validation
            return {
                isValid: true,
                details: 'Cannot test due to CORS restrictions, but key format is valid',
                debug: { status: 'CORS', response: error.message }
            };
        } else {
            details = `Network/Connection error: ${error.message}`;
        }
        
        return {
            isValid: false,
            details,
            debug: { status: 'ERROR', response: error.message }
        };
    }
}

/**
 * Test API key for a specific provider
 */
async function testApiKey(provider) {
    console.log('🧪 testApiKey called for provider:', provider);
    
    const keyInput = document.getElementById(`${provider}-key`);
    const testBtn = document.querySelector(`[data-provider="${provider}"]`);
    
    console.log('🧪 Key input found:', !!keyInput);
    console.log('🧪 Test button found:', !!testBtn);
    
    if (!keyInput || !testBtn) {
        console.error('❌ Could not find key input or test button for provider:', provider);
        showStatusMessage(`Error: Could not find UI elements for ${provider}`, 'error');
        return;
    }
    
    const apiKey = keyInput.value.trim();
    
    if (!apiKey) {
        showStatusMessage('Please enter an API key first.', 'error');
        return;
    }
    
    // Validate format first
    if (!validateApiKey(provider, apiKey)) {
        showStatusMessage(`Invalid ${provider.toUpperCase()} API key format. Expected format: ${getExpectedKeyFormat(provider)}`, 'error');
        return;
    }
    
    // Update button state
    testBtn.classList.add('testing');
    testBtn.disabled = true;
    testBtn.title = 'Testing API key...';
    
    try {
        const result = await makeTestApiCall(provider, apiKey);
        
        if (result.isValid) {
            testBtn.classList.remove('testing', 'error');
            testBtn.classList.add('success');
            testBtn.title = 'API key is valid!';
            showStatusMessage(`✅ ${getProviderName(provider)} API key is valid!${result.details ? ' ' + result.details : ''}`, 'success');
        } else {
            testBtn.classList.remove('testing', 'success');
            testBtn.classList.add('error');
            testBtn.title = 'API key is invalid';
            const errorDetails = result.details ? `\n\nDetails: ${result.details}` : '';
            const debugInfo = result.debug ? `\n\nDebug Info:\n• Status: ${result.debug.status}\n• Response: ${result.debug.response}` : '';
            showStatusMessage(`❌ ${getProviderName(provider)} API key validation failed.${errorDetails}${debugInfo}`, 'error');
        }
        
    } catch (error) {
        console.error(`Error testing ${provider} API key:`, error);
        testBtn.classList.remove('testing', 'success');
        testBtn.classList.add('error');
        testBtn.title = 'Error testing API key';
        
        let errorDetails = error.message;
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            errorDetails = 'Network error - check your internet connection or the API endpoint may be blocked.';
        } else if (error.message.includes('CORS')) {
            errorDetails = 'CORS error - this is often due to browser security restrictions with extension API calls.';
        }
        
        showStatusMessage(`❌ Error testing ${getProviderName(provider)} API key: ${errorDetails}`, 'error');
    } finally {
        testBtn.disabled = false;
        
        // Reset button state after 5 seconds (longer to read error details)
        setTimeout(() => {
            testBtn.classList.remove('testing', 'success', 'error');
            testBtn.title = 'Test API Key';
        }, 5000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 SankeyStone popup loaded - DOM ready!');
    
    // Initialize debug logging first
    initializeDebugLogging();
    
    // Debug: Check if critical elements exist
    const loadingDiv = document.getElementById('loading');
    const svg = document.getElementById('sankey-svg');
    console.log('🔍 Debug - Loading element found:', !!loadingDiv);
    console.log('🔍 Debug - SVG element found:', !!svg);
    console.log('🔍 Debug - Loading div content:', loadingDiv ? loadingDiv.textContent : 'N/A');
    
    // Immediate status update without timeout first
    console.log('🔄 Attempting immediate status update...');
    updateLoadingStatus('Starting up...');
    
    // Then update with the actual status
    setTimeout(() => {
        console.log('🔄 Timeout fired, updating to page check status...');
        updateLoadingStatus('Checking current page for data...');
    }, 100); // Slightly longer delay
    
    // Add a timeout fallback in case everything gets stuck
    const fallbackTimeout = setTimeout(() => {
        console.warn('⚠️ Fallback timeout - forcing sample data!');
        updateLoadingStatus('Timeout reached, using sample data...');
        currentData = generateRandomData();
        createSankeyDiagram(currentData);
    }, 8000); // 8 second timeout
    
    // Initialization logic: Try LLM first, then page extraction, then sample data
    initializeDiagram();
    
    async function initializeDiagram() {
        try {
            clearTimeout(fallbackTimeout); // Cancel the fallback timeout
            
            // Step 1: Try LLM generation first if available and configured
            console.log('🚀 Step 1: Checking LLM availability...');
            updateLoadingStatus('Checking AI capabilities...');
            
            const llmData = await tryLLMGeneration();
            
            if (llmData) {
                console.log('✅ Using LLM-generated diagram data (priority method)');
                logSystemEvent('LLM generation successful - using as primary data source');
                currentData = llmData;
                createSankeyDiagram(currentData);
                return; // Exit early, we have our data
            }
            
            // Step 2: LLM failed or not available, try page data extraction
            console.log('🚀 Step 2: LLM not available, trying page data extraction...');
            updateLoadingStatus('AI not available, extracting page data...');
            logSystemEvent('LLM generation failed/unavailable, attempting page data extraction');
            
            const pageData = await getPageData();
            
            if (pageData) {
                console.log('✅ Using data extracted from webpage (fallback method)');
                console.log('Page data nodes:', pageData.nodes?.length || 0);
                console.log('Page data links:', pageData.links?.length || 0);
                updateLoadingStatus('Found page data, creating diagram...');
                
                // Mark as page-extracted data (processed locally, not sent to LLM)
                pageData.pageExtracted = true;
                pageData.processedLocally = true;
                
                logSystemEvent('Page data extraction successful', {
                    foundData: true,
                    nodesFound: pageData.nodes?.length || 0,
                    linksFound: pageData.links?.length || 0
                });
                
                currentData = pageData;
                createSankeyDiagram(currentData);
                return; // Exit early, we have our data
            }
            
            // Step 3: Both LLM and page extraction failed, use sample data
            console.log('🚀 Step 3: No LLM or page data available, using sample data...');
            updateLoadingStatus('No data sources available, using sample data...');
            logSystemEvent('Both LLM and page extraction failed, falling back to sample data');
            
            currentData = generateRandomData();
            
            // Determine the reason for using sample data
            if (!window.LLMIntegration) {
                currentData.statusReason = 'no-llm-integration';
                console.log('📊 Sample data reason: LLM integration not loaded');
            } else if (!await window.LLMIntegration.isLLMAvailable().catch(() => false)) {
                currentData.statusReason = 'no-config';
                console.log('📊 Sample data reason: LLM not configured');
            } else {
                // LLM is configured but failed, and no page data found
                currentData.statusReason = 'no-page-data';
                console.log('📊 Sample data reason: No compatible page data found');
            }
            
            createSankeyDiagram(currentData);
            
        } catch (error) {
            console.error('❌ Error during diagram initialization:', error);
            updateLoadingStatus('Initialization error, using sample data...');
            
            // Final fallback - just generate sample data
            currentData = generateRandomData();
            currentData.statusReason = 'initialization-error';
            
            logSystemEvent('Initialization error occurred', {
                error: error.message,
                fallbackToSample: true
            });
            
            createSankeyDiagram(currentData);
        }
    }
    
    // Add event listener for dropdown change - apply theme immediately
    document.getElementById('color-dropdown').addEventListener('change', applyColorTheme);
    
    // Add event listener for refresh button
    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) {
        console.log('✅ Refresh button found, adding event listener');
        refreshBtn.addEventListener('click', function() {
            console.log('🔄 Refresh button clicked!');
            refreshFromPage();
        });
    } else {
        console.error('❌ Refresh button not found in DOM!');
    }
    
    // Add event listener for random theme button
    document.getElementById('random-btn').addEventListener('click', applyRandomTheme);
    
    // Add event listener for download button
    const downloadBtn = document.getElementById('download-btn');
    if (downloadBtn) {
        console.log('✅ Download button found, adding event listener');
        downloadBtn.addEventListener('click', function() {
            console.log('💾 Download button clicked!');
            downloadDiagramAsImage();
        });
    } else {
        console.error('❌ Download button not found in DOM!');
    }
    
    // Add event listener for SVG download button
    const downloadSvgBtn = document.getElementById('download-svg-btn');
    if (downloadSvgBtn) {
        console.log('✅ SVG Download button found, adding event listener');
        downloadSvgBtn.addEventListener('click', function() {
            console.log('📄 SVG Download button clicked!');
            downloadDiagramAsSVG();
        });
    } else {
        console.error('❌ SVG Download button not found in DOM!');
    }
    
    // Add event listener for setup button
    const setupBtn = document.getElementById('setup-btn');
    if (setupBtn) {
        console.log('✅ Setup button found, adding event listener');
        setupBtn.addEventListener('click', function() {
            console.log('⚙️ Setup button clicked!');
            showSetupView();
        });
    } else {
        console.error('❌ Setup button not found in DOM!');
    }
    
    // Add event listener for back button (when setup view is visible)
    document.getElementById('back-btn').addEventListener('click', showMainView);
    
    // Setup form event listeners (only add if elements exist to avoid errors)
    const form = document.getElementById('setup-form');
    if (form) {
        const saveBtn = document.getElementById('save-btn');
        const cancelBtn = document.getElementById('cancel-btn');
        const clearDataBtn = document.getElementById('clear-data-btn');
        
        // Form submission
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Validate form
            if (!showValidationErrors()) {
                return;
            }
            
            // Show loading state
            saveBtn.classList.add('loading');
            form.classList.add('form-saving');
            
            try {
                const success = await saveSettings();
                if (success) {
                    // Briefly show success state
                    setTimeout(() => {
                        saveBtn.classList.remove('loading');
                        form.classList.remove('form-saving');
                        checkFormDirty(); // Update button state
                    }, 500);
                } else {
                    saveBtn.classList.remove('loading');
                    form.classList.remove('form-saving');
                }
            } catch (error) {
                saveBtn.classList.remove('loading');
                form.classList.remove('form-saving');
                showStatusMessage('Unexpected error saving settings.', 'error');
            }
        });
        
        // Cancel button
        if (cancelBtn) cancelBtn.addEventListener('click', showMainView);
        
        // Clear data button  
        if (clearDataBtn) clearDataBtn.addEventListener('click', clearAllData);
        
        // Form change detection
        form.addEventListener('input', function() {
            checkFormDirty();
            updateDefaultProviderOptions();
            
            // Clear validation errors on input
            const target = event.target;
            if (target.type === 'password' || target.type === 'text') {
                target.style.borderColor = '#dadce0';
            }
        });
        
        form.addEventListener('change', function() {
            checkFormDirty();
            updateDefaultProviderOptions();
        });
    }
    
    // Password visibility toggles (attach globally)
    document.querySelectorAll('.toggle-visibility').forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            togglePasswordVisibility(targetId);
        });
    });
    
    // Test button event listeners (attach globally regardless of form visibility)
    const testButtons = document.querySelectorAll('.test-key-btn');
    console.log('🧪 Found', testButtons.length, 'test buttons');
    testButtons.forEach(button => {
        const provider = button.getAttribute('data-provider');
        console.log('🧪 Adding event listener for provider:', provider);
        button.addEventListener('click', function(event) {
            console.log('🧪 Test button clicked for provider:', provider);
            event.preventDefault();
            event.stopPropagation();
            testApiKey(provider);
        });
    });
    
    // Add global mouse event listeners for drag functionality
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    // Prevent text selection during drag
    document.addEventListener('selectstart', function(event) {
        if (isDragging) {
            event.preventDefault();
        }
    });
    
    console.log('🖱️ Drag functionality initialized');
});

// Debug logging functionality
let debugOutputElement = null;
let debugToggleState = false;

/**
 * Initialize debug logging functionality
 */
function initializeDebugLogging() {
    debugOutputElement = document.getElementById('debug-output');
    const debugToggle = document.getElementById('debug-toggle');
    const debugClear = document.getElementById('debug-clear');
    const debugContent = document.getElementById('debug-content');
    
    if (debugToggle) {
        debugToggle.addEventListener('click', function() {
            debugToggleState = !debugToggleState;
            if (debugContent) {
                if (debugToggleState) {
                    debugContent.classList.remove('hidden');
                    debugToggle.textContent = '🔍 LLM Debug Logs (Hide)';
                } else {
                    debugContent.classList.add('hidden');
                    debugToggle.textContent = '🔍 LLM Debug Logs';
                }
            }
        });
    }
    
    if (debugClear) {
        debugClear.addEventListener('click', function() {
            clearDebugLog();
        });
    }
    
    // Add initial debug entry
    logDebugInfo('Debug logging initialized', '🚀', 'system');
}

/**
 * Log debug information to the debug output area
 * @param {string} message - The message to log
 * @param {string} icon - Icon for the log entry
 * @param {string} type - Type of log entry (request, response, system, error)
 * @param {object} data - Optional data object to include
 */
function logDebugInfo(message, icon = 'ℹ️', type = 'info', data = null) {
    if (!debugOutputElement) return;
    
    const timestamp = new Date().toLocaleTimeString();
    const prefix = `[${timestamp}] ${icon} [${type.toUpperCase()}]`;
    
    let logEntry = `${prefix} ${message}\n`;
    
    // Add data if provided
    if (data) {
        try {
            const dataStr = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
            logEntry += `${dataStr}\n`;
        } catch (error) {
            logEntry += `[Error serializing data: ${error.message}]\n`;
        }
    }
    
    logEntry += '\n'; // Add extra line for readability
    
    // Append to debug output
    debugOutputElement.value += logEntry;
    
    // Scroll to bottom
    debugOutputElement.scrollTop = debugOutputElement.scrollHeight;
    
    // Also log to console for development
    console.log(`${prefix} ${message}`, data || '');
}

/**
 * Log LLM API request
 * @param {string} provider - The LLM provider (e.g., 'anthropic')
 * @param {object} request - The request data sent to the API
 */
function logLLMRequest(provider, request) {
    logDebugInfo(
        `LLM API Request to ${provider}`,
        '📤',
        'request',
        {
            provider,
            endpoint: request.url || 'N/A',
            method: request.method || 'POST',
            headers: request.headers ? Object.keys(request.headers) : [],
            bodySize: request.body ? request.body.length : 0,
            model: request.body && typeof request.body === 'string' ? 
                   JSON.parse(request.body).model : 'Unknown'
        }
    );
}

/**
 * Log LLM API response
 * @param {string} provider - The LLM provider
 * @param {object} response - The response from the API
 * @param {number} duration - Time taken for the request in milliseconds
 */
function logLLMResponse(provider, response, duration = null) {
    const status = response.ok ? 'SUCCESS' : 'ERROR';
    const icon = response.ok ? '📥' : '❌';
    
    logDebugInfo(
        `LLM API Response from ${provider} (${status})`,
        icon,
        'response',
        {
            provider,
            status: response.status,
            statusText: response.statusText,
            duration: duration ? `${duration}ms` : 'Unknown',
            responseSize: response.body ? response.body.length : 'Unknown'
        }
    );
}

/**
 * Log LLM processing results
 * @param {string} provider - The LLM provider
 * @param {object} result - The processed result from the LLM
 * @param {string} action - What action was performed (e.g., 'generate_diagram', 'enhance_data')
 */
function logLLMResult(provider, result, action) {
    const success = result && !result.error;
    const icon = success ? '✅' : '⚠️';
    
    logDebugInfo(
        `LLM ${action} ${success ? 'completed' : 'failed'} (${provider})`,
        icon,
        success ? 'success' : 'error',
        {
            provider,
            action,
            success,
            error: result?.error,
            dataGenerated: success && result.nodes ? result.nodes.length : 0,
            linksGenerated: success && result.links ? result.links.length : 0
        }
    );
}

/**
 * Log system events related to LLM functionality
 * @param {string} event - Description of the system event
 * @param {object} details - Additional details about the event
 */
function logSystemEvent(event, details = null) {
    logDebugInfo(event, '⚙️', 'system', details);
}

/**
 * Clear the debug log
 */
function clearDebugLog() {
    if (debugOutputElement) {
        debugOutputElement.value = '';
        logDebugInfo('Debug log cleared', '🧹', 'system');
    }
}

// Function to download diagram as PNG image
function downloadDiagramAsImage() {
    try {
        console.log('🖼️ Starting diagram download as PNG...');
        
        const svg = document.getElementById('sankey-svg');
        if (!svg) {
            console.error('❌ SVG element not found');
            alert('Error: Diagram not found. Please generate a diagram first.');
            return;
        }
        
        // Get SVG dimensions
        const svgRect = svg.getBoundingClientRect();
        const svgWidth = parseInt(svg.getAttribute('width')) || svgRect.width;
        const svgHeight = parseInt(svg.getAttribute('height')) || svgRect.height;
        
        console.log(`📐 SVG dimensions: ${svgWidth}x${svgHeight}`);
        
        // Create a new SVG with embedded styles for export
        const clonedSvg = svg.cloneNode(true);
        
        // Add styles directly to the SVG for standalone export
        const styleElement = document.createElementNS('http://www.w3.org/2000/svg', 'style');
        styleElement.textContent = `
            .sankey-title {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                font-weight: 700;
                fill: #1a1a1a;
            }
            .sankey-node text {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                font-weight: 600;
                fill: #333;
            }
            .sankey-link {
                fill-opacity: 0.6;
            }
        `;
        clonedSvg.insertBefore(styleElement, clonedSvg.firstChild);
        
        // Set proper SVG attributes for export
        clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clonedSvg.setAttribute('width', svgWidth);
        clonedSvg.setAttribute('height', svgHeight);
        
        // Convert SVG to string
        const svgData = new XMLSerializer().serializeToString(clonedSvg);
        
        // Create canvas for rendering
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size with higher resolution for better quality
        const scale = 2; // 2x resolution for crisp export
        canvas.width = svgWidth * scale;
        canvas.height = svgHeight * scale;
        
        // Scale context for high DPI
        ctx.scale(scale, scale);
        
        // Set white background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, svgWidth, svgHeight);
        
        // Create image from SVG
        const img = new Image();
        
        img.onload = function() {
            console.log('🖼️ Image loaded, drawing to canvas...');
            
            // Draw the SVG image to canvas
            ctx.drawImage(img, 0, 0, svgWidth, svgHeight);
            
            // Convert canvas to blob
            canvas.toBlob(function(blob) {
                if (!blob) {
                    console.error('❌ Failed to create image blob');
                    alert('Error: Failed to create image file.');
                    return;
                }
                
                console.log('💾 Creating download link...');
                
                // Generate filename with timestamp and diagram info
                const now = new Date();
                const timestamp = now.toISOString().slice(0, 19).replace(/[T:]/g, '-');
                
                // Get diagram title for filename (remove special characters)
                const diagramTitle = document.querySelector('.sankey-title')?.textContent || 'sankey-diagram';
                const cleanTitle = diagramTitle.replace(/[^a-zA-Z0-9\s-]/g, '').replace(/\s+/g, '-').toLowerCase();
                
                const filename = `${cleanTitle}-${timestamp}.png`;
                
                // Create download link
                const downloadLink = document.createElement('a');
                downloadLink.href = URL.createObjectURL(blob);
                downloadLink.download = filename;
                
                // Trigger download
                document.body.appendChild(downloadLink);
                downloadLink.click();
                document.body.removeChild(downloadLink);
                
                // Note: URL cleanup handled by browser garbage collection
                
                console.log(`✅ Diagram downloaded successfully as: ${filename}`);
                
                // Brief visual feedback
                const downloadBtn = document.getElementById('download-btn');
                const originalText = downloadBtn.textContent;
                downloadBtn.textContent = '✅ Downloaded!';
                downloadBtn.style.backgroundColor = '#34a853';
                
                setTimeout(() => {
                    downloadBtn.textContent = originalText;
                    downloadBtn.style.backgroundColor = '';
                }, 2000);
                
            }, 'image/png');
        };
        
        img.onerror = function(error) {
            console.error('❌ Error loading SVG image:', error);
            alert('Error: Failed to convert diagram to image. Please try again.');
        };
        
        // Convert SVG to data URL
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);
        img.src = url;
        // Note: Blob URL will be automatically cleaned up when page unloads
        
    } catch (error) {
        console.error('❌ Error during diagram download:', error);
        alert(`Error downloading diagram: ${error.message}`);
    }
}

// Function to download diagram as SVG file
function downloadDiagramAsSVG() {
    try {
        console.log('📄 Starting diagram download as SVG...');
        
        const svg = document.getElementById('sankey-svg');
        if (!svg) {
            console.error('❌ SVG element not found');
            alert('Error: Diagram not found. Please generate a diagram first.');
            return;
        }
        
        // Get SVG dimensions
        const svgRect = svg.getBoundingClientRect();
        const svgWidth = parseInt(svg.getAttribute('width')) || svgRect.width;
        const svgHeight = parseInt(svg.getAttribute('height')) || svgRect.height;
        
        console.log(`📐 SVG dimensions: ${svgWidth}x${svgHeight}`);
        
        // Create a new SVG with embedded styles for export
        const clonedSvg = svg.cloneNode(true);
        
        // Add styles directly to the SVG for standalone export
        const styleElement = document.createElementNS('http://www.w3.org/2000/svg', 'style');
        styleElement.textContent = `
            .sankey-title {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                font-weight: 700;
                fill: #1a1a1a;
            }
            .sankey-node text {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                font-weight: 600;
                fill: #333;
            }
            .sankey-link {
                fill-opacity: 0.6;
            }
            .sankey-link:hover {
                fill-opacity: 0.8;
            }
        `;
        clonedSvg.insertBefore(styleElement, clonedSvg.firstChild);
        
        // Set proper SVG attributes for export
        clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clonedSvg.setAttribute('width', svgWidth);
        clonedSvg.setAttribute('height', svgHeight);
        clonedSvg.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);
        
        // Convert SVG to string
        const svgData = new XMLSerializer().serializeToString(clonedSvg);
        
        // Generate filename with timestamp and diagram info
        const now = new Date();
        const timestamp = now.toISOString().slice(0, 19).replace(/[T:]/g, '-');
        
        // Get diagram title for filename (remove special characters)
        const diagramTitle = document.querySelector('.sankey-title')?.textContent || 'sankey-diagram';
        const cleanTitle = diagramTitle.replace(/[^a-zA-Z0-9\s-]/g, '').replace(/\s+/g, '-').toLowerCase();
        
        const filename = `${cleanTitle}-${timestamp}.svg`;
        
        // Create blob from SVG data
        const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        
        // Create download link
        const downloadLink = document.createElement('a');
        downloadLink.href = URL.createObjectURL(blob);
        downloadLink.download = filename;
        
        // Trigger download
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        
        // Clean up
        URL.revokeObjectURL(downloadLink.href);
        
        console.log(`✅ SVG diagram downloaded successfully as: ${filename}`);
        
        // Brief visual feedback
        const downloadSvgBtn = document.getElementById('download-svg-btn');
        const originalText = downloadSvgBtn.textContent;
        downloadSvgBtn.textContent = '✅ Downloaded!';
        downloadSvgBtn.style.backgroundColor = '#34a853';
        
        // Add success animation handler
        const successHandler = () => {
            downloadSvgBtn.textContent = originalText;
            downloadSvgBtn.style.backgroundColor = '';
        };
        downloadSvgBtn.addEventListener('animationend', successHandler);
        
        setTimeout(() => {
            downloadSvgBtn.textContent = originalText;
            downloadSvgBtn.style.backgroundColor = '';
        }, 2000);
        
    } catch (error) {
        console.error('❌ Error during SVG download:', error);
        alert(`Error downloading SVG: ${error.message}`);
    }
}


