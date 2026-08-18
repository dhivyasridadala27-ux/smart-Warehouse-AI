/**
 * SMARTSTOCK AI - ENTERPRISE SMART WAREHOUSE & FULFILLMENT CONTROL CENTER
 * "Detect. Decide. Deliver."
 * Core Architecture & Reactive State Store
 */

// ==========================================================================
// 1. GLOBAL STATE STORE & REALISTIC MOCK DATA
// ==========================================================================
const WarehouseDB = {
  // 22 Realistic Products
  products: [
    { sku: 'SKU-A102', name: 'Wireless Ergonomic Keyboard', category: 'Peripherals', location: 'Aisle 4 / Rack A2 / Shelf 2', available: 7, reserved: 13, damaged: 1, reorderLevel: 10, incoming: 25, unitCost: 45.00, dailyDemand: 6, leadTimeDays: 4 },
    { sku: 'SKU-B204', name: 'Precision Wireless Mouse', category: 'Peripherals', location: 'Aisle 2 / Rack A1 / Shelf 1', available: 4, reserved: 8, damaged: 0, reorderLevel: 15, incoming: 50, unitCost: 28.50, dailyDemand: 5, leadTimeDays: 2 },
    { sku: 'SKU-C301', name: 'USB-C 10-in-1 Fast Dock Hub', category: 'Cables & Power', location: 'Aisle 2 / Rack B3 / Shelf 1', available: 0, reserved: 14, damaged: 2, reorderLevel: 20, incoming: 40, unitCost: 55.00, dailyDemand: 8, leadTimeDays: 5 },
    { sku: 'SKU-D405', name: 'Aluminum Laptop Stand Pro', category: 'Ergonomics', location: 'Aisle 1 / Rack C1 / Shelf 3', available: 42, reserved: 6, damaged: 0, reorderLevel: 12, incoming: 0, unitCost: 32.00, dailyDemand: 3, leadTimeDays: 3 },
    { sku: 'SKU-E501', name: 'Noise-Cancelling BT Speaker', category: 'Audio & Video', location: 'Aisle 3 / Rack B1 / Shelf 2', available: 26, reserved: 4, damaged: 1, reorderLevel: 10, incoming: 0, unitCost: 65.00, dailyDemand: 4, leadTimeDays: 4 },
    { sku: 'SKU-F602', name: '20,000mAh PD Power Bank', category: 'Cables & Power', location: 'Aisle 3 / Rack C2 / Shelf 1', available: 5, reserved: 12, damaged: 3, reorderLevel: 15, incoming: 30, unitCost: 38.00, dailyDemand: 7, leadTimeDays: 3 },
    { sku: 'SKU-G703', name: '4K Ultra-HD Streaming Webcam', category: 'Audio & Video', location: 'Aisle 1 / Rack A3 / Shelf 2', available: 18, reserved: 5, damaged: 0, reorderLevel: 8, incoming: 0, unitCost: 89.00, dailyDemand: 2, leadTimeDays: 5 },
    { sku: 'SKU-H804', name: 'ANC Studio Headphones', category: 'Audio & Video', location: 'Aisle 2 / Rack B1 / Shelf 3', available: 14, reserved: 3, damaged: 0, reorderLevel: 6, incoming: 15, unitCost: 120.00, dailyDemand: 2, leadTimeDays: 4 },
    { sku: 'SKU-I905', name: 'RGB Mechanical Gaming Keyboard', category: 'Peripherals', location: 'Aisle 4 / Rack A3 / Shelf 1', available: 31, reserved: 9, damaged: 0, reorderLevel: 10, incoming: 0, unitCost: 75.00, dailyDemand: 4, leadTimeDays: 3 },
    { sku: 'SKU-J106', name: '34" Curved UltraWide Monitor', category: 'Displays', location: 'Aisle 5 / Rack C3 / Shelf 1', available: 9, reserved: 4, damaged: 1, reorderLevel: 5, incoming: 10, unitCost: 380.00, dailyDemand: 1, leadTimeDays: 7 },
    { sku: 'SKU-K207', name: 'Thunderbolt 4 Pro Cable (2m)', category: 'Cables & Power', location: 'Aisle 2 / Rack C2 / Shelf 2', available: 65, reserved: 10, damaged: 0, reorderLevel: 25, incoming: 0, unitCost: 19.50, dailyDemand: 9, leadTimeDays: 2 },
    { sku: 'SKU-L308', name: '100W GaN Wall Fast Charger', category: 'Cables & Power', location: 'Aisle 3 / Rack A2 / Shelf 3', available: 3, reserved: 18, damaged: 0, reorderLevel: 20, incoming: 45, unitCost: 34.00, dailyDemand: 8, leadTimeDays: 3 },
    { sku: 'SKU-M409', name: 'Dual Monitor Desk Mount Arm', category: 'Ergonomics', location: 'Aisle 1 / Rack B2 / Shelf 1', available: 22, reserved: 5, damaged: 0, reorderLevel: 8, incoming: 0, unitCost: 58.00, dailyDemand: 3, leadTimeDays: 4 },
    { sku: 'SKU-N510', name: 'Anti-Fatigue Standing Mat', category: 'Ergonomics', location: 'Aisle 5 / Rack C1 / Shelf 2', available: 16, reserved: 2, damaged: 0, reorderLevel: 5, incoming: 0, unitCost: 42.00, dailyDemand: 2, leadTimeDays: 3 },
    { sku: 'SKU-O611', name: '10" Studio LED Ring Light', category: 'Audio & Video', location: 'Aisle 1 / Rack A1 / Shelf 3', available: 38, reserved: 7, damaged: 0, reorderLevel: 10, incoming: 0, unitCost: 29.00, dailyDemand: 4, leadTimeDays: 2 },
    { sku: 'SKU-P712', name: 'Braided HDMI 2.1 Ultra Cable', category: 'Cables & Power', location: 'Aisle 2 / Rack C2 / Shelf 3', available: 84, reserved: 12, damaged: 0, reorderLevel: 30, incoming: 0, unitCost: 12.00, dailyDemand: 11, leadTimeDays: 2 },
    { sku: 'SKU-Q813', name: 'Vertical Ergonomic Laser Mouse', category: 'Peripherals', location: 'Aisle 4 / Rack A1 / Shelf 2', available: 11, reserved: 6, damaged: 0, reorderLevel: 10, incoming: 20, unitCost: 39.00, dailyDemand: 3, leadTimeDays: 3 },
    { sku: 'SKU-R914', name: 'MagSafe 3-in-1 Wireless Stand', category: 'Cables & Power', location: 'Aisle 3 / Rack B2 / Shelf 3', available: 8, reserved: 14, damaged: 2, reorderLevel: 12, incoming: 30, unitCost: 62.00, dailyDemand: 5, leadTimeDays: 4 },
    { sku: 'SKU-S115', name: 'USB Cardioid Condenser Mic', category: 'Audio & Video', location: 'Aisle 1 / Rack B1 / Shelf 1', available: 19, reserved: 3, damaged: 0, reorderLevel: 8, incoming: 0, unitCost: 79.00, dailyDemand: 2, leadTimeDays: 3 },
    { sku: 'SKU-T216', name: '27" 4K IPS HDR Monitor', category: 'Displays', location: 'Aisle 5 / Rack C3 / Shelf 2', available: 12, reserved: 5, damaged: 0, reorderLevel: 6, incoming: 12, unitCost: 290.00, dailyDemand: 2, leadTimeDays: 6 },
    { sku: 'SKU-U317', name: 'Smart Cable Management Spine', category: 'Ergonomics', location: 'Aisle 1 / Rack C1 / Shelf 1', available: 52, reserved: 4, damaged: 0, reorderLevel: 15, incoming: 0, unitCost: 18.00, dailyDemand: 4, leadTimeDays: 2 },
    { sku: 'SKU-V418', name: 'External M.2 NVMe SSD Case', category: 'Peripherals', location: 'Aisle 4 / Rack B3 / Shelf 2', available: 27, reserved: 8, damaged: 0, reorderLevel: 10, incoming: 0, unitCost: 31.00, dailyDemand: 4, leadTimeDays: 3 }
  ],

  // 16 Realistic Fulfillment Orders
  orders: [
    {
      id: '#1042',
      customer: 'Apex Logistics Inc.',
      tier: 'Enterprise',
      orderDate: '2026-08-18 08:30 AM',
      urgency: 'Same-Day',
      priority: 'Critical',
      priorityScore: 92,
      items: [
        { sku: 'SKU-A102', name: 'Wireless Ergonomic Keyboard', qty: 10, allocated: 7, loc: 'Aisle 4 / Rack A2' },
        { sku: 'SKU-C301', name: 'USB-C 10-in-1 Fast Dock Hub', qty: 2, allocated: 2, loc: 'Aisle 2 / Rack B3' },
        { sku: 'SKU-D405', name: 'Aluminum Laptop Stand Pro', qty: 1, allocated: 1, loc: 'Aisle 1 / Rack C1' }
      ],
      status: 'Picking',
      paymentStatus: 'Paid',
      expectedDispatch: 'Today 14:00 (In 55m)',
      assignedPicker: 'Marcus Vance',
      carrier: 'FedEx Priority',
      trackingNumber: 'FX-9842019482',
      packageType: 'Heavy Duty Box 03',
      allocationRationale: 'Critical SLA: Allocated 7/10 units on-hand. Remaining 3 reserved against Inbound PO-802.'
    },
    {
      id: '#1043',
      customer: 'Nexus Retail Corp',
      tier: 'VIP',
      orderDate: '2026-08-18 09:15 AM',
      urgency: 'Same-Day',
      priority: 'High',
      priorityScore: 84,
      items: [
        { sku: 'SKU-B204', name: 'Precision Wireless Mouse', qty: 4, allocated: 4, loc: 'Aisle 2 / Rack A1' },
        { sku: 'SKU-K207', name: 'Thunderbolt 4 Pro Cable', qty: 6, allocated: 6, loc: 'Aisle 2 / Rack C2' }
      ],
      status: 'Packing',
      paymentStatus: 'Paid',
      expectedDispatch: 'Today 14:30',
      assignedPicker: 'Aisha Patel',
      carrier: 'DHL Express',
      trackingNumber: 'DHL-39018402',
      packageType: 'Standard Carton 02',
      allocationRationale: 'Fully allocated from Rack A1 & C2 inventory pools.'
    },
    {
      id: '#1044',
      customer: 'TechNova Solutions',
      tier: 'Enterprise',
      orderDate: '2026-08-18 07:45 AM',
      urgency: 'Next-Day',
      priority: 'High',
      priorityScore: 82,
      items: [
        { sku: 'SKU-I905', name: 'RGB Mechanical Gaming Keyboard', qty: 5, allocated: 5, loc: 'Aisle 4 / Rack A3' },
        { sku: 'SKU-O611', name: '10" Studio LED Ring Light', qty: 3, allocated: 3, loc: 'Aisle 1 / Rack A1' }
      ],
      status: 'Ready to Dispatch',
      paymentStatus: 'Net-30',
      expectedDispatch: 'Today 15:00',
      assignedPicker: 'Carlos Mendez',
      carrier: 'FedEx Priority',
      trackingNumber: 'FX-889104059',
      packageType: 'Standard Carton 02',
      allocationRationale: '100% stock allocated and verified passed QC.'
    },
    {
      id: '#1045',
      customer: 'Vanguard Systems',
      tier: 'Enterprise',
      orderDate: '2026-08-18 09:40 AM',
      urgency: 'Same-Day',
      priority: 'Critical',
      priorityScore: 94,
      items: [
        { sku: 'SKU-J106', name: '34" Curved UltraWide Monitor', qty: 2, allocated: 2, loc: 'Aisle 5 / Rack C3' },
        { sku: 'SKU-M409', name: 'Dual Monitor Desk Mount Arm', qty: 2, allocated: 2, loc: 'Aisle 1 / Rack B2' }
      ],
      status: 'Picking',
      paymentStatus: 'Paid',
      expectedDispatch: 'Today 14:00',
      assignedPicker: 'Liam O\'Connor',
      carrier: 'Dedicated Fleet',
      trackingNumber: 'FLT-04-A92',
      packageType: 'Freight Pallet',
      allocationRationale: 'Heavy monitor order prioritized on bay dock.'
    },
    {
      id: '#1046',
      customer: 'CyberGate Technologies',
      tier: 'VIP',
      orderDate: '2026-08-18 10:00 AM',
      urgency: 'Next-Day',
      priority: 'Medium',
      priorityScore: 68,
      items: [
        { sku: 'SKU-G703', name: '4K Ultra-HD Streaming Webcam', qty: 4, allocated: 4, loc: 'Aisle 1 / Rack A3' }
      ],
      status: 'Allocated',
      paymentStatus: 'Paid',
      expectedDispatch: 'Tomorrow 10:00 AM',
      assignedPicker: 'Unassigned',
      carrier: 'UPS Ground',
      trackingNumber: '1Z-994018402',
      packageType: 'Small Parcel 01',
      allocationRationale: 'Reserved in picking buffer.'
    },
    {
      id: '#1047',
      customer: 'BlueWave Audio Lab',
      tier: 'Standard',
      orderDate: '2026-08-18 09:30 AM',
      urgency: 'Standard-2Day',
      priority: 'Medium',
      priorityScore: 58,
      items: [
        { sku: 'SKU-E501', name: 'Noise-Cancelling BT Speaker', qty: 2, allocated: 2, loc: 'Aisle 3 / Rack B1' },
        { sku: 'SKU-H804', name: 'ANC Studio Headphones', qty: 1, allocated: 1, loc: 'Aisle 2 / Rack B1' }
      ],
      status: 'Allocated',
      paymentStatus: 'Paid',
      expectedDispatch: 'Tomorrow 14:00',
      assignedPicker: 'Unassigned',
      carrier: 'UPS Ground',
      trackingNumber: '1Z-884019583',
      packageType: 'Standard Carton 01',
      allocationRationale: 'Standard ground allocation.'
    },
    {
      id: '#1048',
      customer: 'Global Imports LLC',
      tier: 'Enterprise',
      orderDate: '2026-08-18 06:50 AM',
      urgency: 'Same-Day',
      priority: 'Critical',
      priorityScore: 95,
      items: [
        { sku: 'SKU-P712', name: 'Braided HDMI 2.1 Ultra Cable', qty: 12, allocated: 12, loc: 'Aisle 2 / Rack C2' },
        { sku: 'SKU-V418', name: 'External M.2 NVMe SSD Case', qty: 6, allocated: 6, loc: 'Aisle 4 / Rack B3' }
      ],
      status: 'Picking',
      paymentStatus: 'Paid',
      expectedDispatch: 'Today 13:30',
      assignedPicker: 'Elena Rostova',
      carrier: 'FedEx Priority',
      trackingNumber: 'FX-301948201',
      packageType: 'Standard Carton 02',
      allocationRationale: 'Express priority cutoff.'
    },
    {
      id: '#1049',
      customer: 'Skyline Creative Studio',
      tier: 'VIP',
      orderDate: '2026-08-18 08:10 AM',
      urgency: 'Next-Day',
      priority: 'High',
      priorityScore: 78,
      items: [
        { sku: 'SKU-T216', name: '27" 4K IPS HDR Monitor', qty: 1, allocated: 1, loc: 'Aisle 5 / Rack C3' }
      ],
      status: 'Ready to Dispatch',
      paymentStatus: 'Paid',
      expectedDispatch: 'Today 16:00',
      assignedPicker: 'Marcus Vance',
      carrier: 'FedEx Priority',
      trackingNumber: 'FX-449102849',
      packageType: 'Fragile Box 04',
      allocationRationale: 'QC passed with high calibration rating.'
    },
    {
      id: '#1050',
      customer: 'Zenith Health Systems',
      tier: 'Enterprise',
      orderDate: '2026-08-18 10:15 AM',
      urgency: 'Same-Day',
      priority: 'Critical',
      priorityScore: 89,
      items: [
        { sku: 'SKU-N510', name: 'Anti-Fatigue Standing Mat', qty: 2, allocated: 2, loc: 'Aisle 5 / Rack C1' },
        { sku: 'SKU-Q813', name: 'Vertical Ergonomic Mouse', qty: 3, allocated: 3, loc: 'Aisle 4 / Rack A1' }
      ],
      status: 'Inventory Check',
      paymentStatus: 'Net-30',
      expectedDispatch: 'Today 15:30',
      assignedPicker: 'Unassigned',
      carrier: 'Dedicated Fleet',
      trackingNumber: 'FLT-04-B11',
      packageType: 'Custom Bundle',
      allocationRationale: 'Evaluating nearest pick batch.'
    },
    {
      id: '#1051',
      customer: 'Casual Tech Supplies',
      tier: 'Standard',
      orderDate: '2026-08-18 10:20 AM',
      urgency: 'Ground-5Day',
      priority: 'Low',
      priorityScore: 41,
      items: [
        { sku: 'SKU-A102', name: 'Wireless Ergonomic Keyboard', qty: 5, allocated: 0, loc: 'Aisle 4 / Rack A2' }
      ],
      status: 'Allocated',
      paymentStatus: 'Paid',
      expectedDispatch: 'Aug 21',
      assignedPicker: 'Unassigned',
      carrier: 'UPS Ground',
      trackingNumber: 'Pending',
      packageType: 'Standard Carton 01',
      allocationRationale: 'Held for Inbound PO-802. Available stock granted to Critical Order #1042.'
    },
    {
      id: '#1052',
      customer: 'Quantum Dynamics',
      tier: 'Standard',
      orderDate: '2026-08-18 09:05 AM',
      urgency: 'Standard-2Day',
      priority: 'Medium',
      priorityScore: 61,
      items: [
        { sku: 'SKU-U317', name: 'Smart Cable Management Spine', qty: 4, allocated: 4, loc: 'Aisle 1 / Rack C1' }
      ],
      status: 'Created',
      paymentStatus: 'Paid',
      expectedDispatch: 'Tomorrow 17:00',
      assignedPicker: 'Unassigned',
      carrier: 'UPS Ground',
      trackingNumber: 'Pending',
      packageType: 'Carton 01',
      allocationRationale: 'Queued for automated batch allocation.'
    },
    {
      id: '#1053',
      customer: 'Alpha Robotics Lab',
      tier: 'VIP',
      orderDate: '2026-08-18 07:15 AM',
      urgency: 'Same-Day',
      priority: 'High',
      priorityScore: 86,
      items: [
        { sku: 'SKU-F602', name: '20,000mAh PD Power Bank', qty: 4, allocated: 4, loc: 'Aisle 3 / Rack C2' }
      ],
      status: 'Dispatched',
      paymentStatus: 'Paid',
      expectedDispatch: 'Dispatched 10:15 AM',
      assignedPicker: 'Aisha Patel',
      carrier: 'DHL Express',
      trackingNumber: 'DHL-94810294',
      packageType: 'Lithium Safe Box',
      allocationRationale: 'Dispatched on morning DHL express flight.'
    },
    {
      id: '#1054',
      customer: 'Vertex Gaming Corp',
      tier: 'Standard',
      orderDate: '2026-08-18 08:00 AM',
      urgency: 'Next-Day',
      priority: 'Medium',
      priorityScore: 66,
      items: [
        { sku: 'SKU-I905', name: 'RGB Mechanical Gaming Keyboard', qty: 2, allocated: 2, loc: 'Aisle 4 / Rack A3' },
        { sku: 'SKU-B204', name: 'Precision Wireless Mouse', qty: 2, allocated: 2, loc: 'Aisle 2 / Rack A1' }
      ],
      status: 'Dispatched',
      paymentStatus: 'Paid',
      expectedDispatch: 'Dispatched 11:00 AM',
      assignedPicker: 'Carlos Mendez',
      carrier: 'FedEx Ground',
      trackingNumber: 'FX-849102830',
      packageType: 'Standard Carton 02',
      allocationRationale: 'Completed dispatch cycle.'
    },
    {
      id: '#1055',
      customer: 'BioMed Diagnostics',
      tier: 'Enterprise',
      orderDate: '2026-08-18 08:45 AM',
      urgency: 'Same-Day',
      priority: 'High',
      priorityScore: 88,
      items: [
        { sku: 'SKU-S115', name: 'USB Cardioid Condenser Mic', qty: 2, allocated: 2, loc: 'Aisle 1 / Rack B1' }
      ],
      status: 'Packing',
      paymentStatus: 'Paid',
      expectedDispatch: 'Today 14:45',
      assignedPicker: 'Elena Rostova',
      carrier: 'FedEx Priority',
      trackingNumber: 'FX-550192849',
      packageType: 'Standard Carton 01',
      allocationRationale: 'Station 03 packing delayed awaiting specialized bubble.'
    },
    {
      id: '#1056',
      customer: 'Cascade Media Group',
      tier: 'Economy',
      orderDate: '2026-08-18 10:30 AM',
      urgency: 'Ground-5Day',
      priority: 'Low',
      priorityScore: 35,
      items: [
        { sku: 'SKU-P712', name: 'Braided HDMI 2.1 Ultra Cable', qty: 3, allocated: 3, loc: 'Aisle 2 / Rack C2' }
      ],
      status: 'Created',
      paymentStatus: 'Paid',
      expectedDispatch: 'Aug 22',
      assignedPicker: 'Unassigned',
      carrier: 'UPS Ground',
      trackingNumber: 'Pending',
      packageType: 'Small Pouch',
      allocationRationale: 'Standard ground queue.'
    },
    {
      id: '#1057',
      customer: 'Starlight Interactive',
      tier: 'VIP',
      orderDate: '2026-08-18 09:50 AM',
      urgency: 'Next-Day',
      priority: 'High',
      priorityScore: 80,
      items: [
        { sku: 'SKU-R914', name: 'MagSafe 3-in-1 Wireless Stand', qty: 2, allocated: 2, loc: 'Aisle 3 / Rack B2' }
      ],
      status: 'Exception',
      paymentStatus: 'Paid',
      expectedDispatch: 'Held for Resolution',
      assignedPicker: 'Liam O\'Connor',
      carrier: 'DHL Express',
      trackingNumber: 'DHL-11928401',
      packageType: 'Standard Carton 01',
      allocationRationale: 'Exception EX-205: Damaged outer seal noticed in picking.'
    }
  ],

  // 5 Pickers
  pickers: [
    { id: 'PK-01', name: 'Marcus Vance', status: 'Picking', currentOrder: '#1042', zone: 'Aisle 4 (Racks A-B)', picksToday: 48, speedRating: '98.4%' },
    { id: 'PK-02', name: 'Aisha Patel', status: 'Assigned', currentOrder: '#1043', zone: 'Aisle 2 (Racks A-C)', picksToday: 56, speedRating: '99.1%' },
    { id: 'PK-03', name: 'Carlos Mendez', status: 'Idle', currentOrder: 'None', zone: 'Staging Hub Alpha', picksToday: 42, speedRating: '96.8%' },
    { id: 'PK-04', name: 'Liam O\'Connor', status: 'Picking', currentOrder: '#1045', zone: 'Aisle 5 (Heavy Freight)', picksToday: 39, speedRating: '97.2%' },
    { id: 'PK-05', name: 'Elena Rostova', status: 'Picking', currentOrder: '#1048', zone: 'Aisle 1-3 (Express)', picksToday: 62, speedRating: '99.5%' }
  ],

  // 3 Packing Stations
  packingStations: [
    { id: '01', name: 'Packing Station 01', status: 'Active', currentOrder: '#1042', customer: 'Apex Logistics', packer: 'Elena Rostova', progress: 85 },
    { id: '02', name: 'Packing Station 02', status: 'Available', currentOrder: 'None', customer: 'None', packer: 'Liam O\'Connor', progress: 0 },
    { id: '03', name: 'Packing Station 03', status: 'Delayed', currentOrder: '#1040', customer: 'BioMed Labs', packer: 'Devonte Reed', progress: 40, delayReason: 'Awaiting Custom Fragile Packaging Materials' }
  ],

  // 6 Exceptions
  exceptions: [
    {
      id: 'EX-204',
      orderId: '#1042',
      sku: 'SKU-C301',
      type: 'Missing Item',
      severity: 'Critical',
      status: 'Awaiting Resolution',
      timestamp: '10:31 AM',
      problem: 'Item missing from expected Bin B2 in Aisle 4 during picking route.',
      impact: 'Blocks urgent Enterprise Order #1042 Same-Day dispatch (Cutoff 14:00).',
      analysis: 'System scanned secondary bins: Bin B3 has 2 unreserved units. Inbound PO-803 also docking at Bay 2.',
      recommendation: 'Re-route picker to secondary Location B3 (Shelf 1) to retrieve remaining 2 units.',
      actionType: 'reroute-b3'
    },
    {
      id: 'EX-205',
      orderId: '#1057',
      sku: 'SKU-R914',
      type: 'Damaged Stock',
      severity: 'High',
      status: 'Awaiting Resolution',
      timestamp: '10:14 AM',
      problem: 'Picker reported torn product packaging and compromised seal in Rack B2.',
      impact: 'VIP Customer SLA violation if shipped with defective retail packaging.',
      analysis: 'Damaged count incremented to 2. Rack B2 has 8 pristine buffer units in secondary reserve.',
      recommendation: 'Quarantine damaged unit to QA Hold Bin. Re-allocate pristine unit from Reserve Buffer B2-Sub.',
      actionType: 'quarantine-sub'
    },
    {
      id: 'EX-202',
      orderId: '#1040',
      sku: 'SKU-J106',
      type: 'Picking Delay',
      severity: 'Medium',
      status: 'Resolved',
      timestamp: '09:45 AM',
      problem: 'Aisle 4 high transit bottleneck caused +12 min picker dwell time.',
      impact: 'Delayed packing station 03 queue.',
      analysis: 'AI rebalanced order pick list to traverse outer aisle corridor.',
      recommendation: 'Task redistributed to Picker PK-05.',
      actionType: 'resolved'
    }
  ],

  // AI Active Recommendations
  recommendations: [
    {
      id: 'REC-01',
      type: 'shortage',
      tag: 'Inventory Conflict',
      title: 'Scarcity Arbitration: SKU-A102 (Wireless Keyboard)',
      body: 'Order #1042 requires 10 units. Only 7 units physically available. Lower-priority Order #1051 also requests 5 units.',
      actionText: 'Allocate 7 units to Critical Order #1042. Reserve incoming stock for remaining 3. Queue Order #1051.',
      buttonLabel: 'Apply Smart Allocation',
      applied: false,
      handler: 'applyAllocationRecommendation'
    },
    {
      id: 'REC-02',
      type: 'lowstock',
      tag: 'Low Stock Prediction',
      title: 'Stockout Risk: SKU-B204 (Wireless Mouse)',
      body: 'Current stock is 4 units with Daily Demand of 5 units. Coverage: 0.8 days vs Supplier Lead Time of 2 days.',
      actionText: 'Trigger Purchase Order PO-904 for 50 units immediately to avoid fulfillment stockouts tomorrow.',
      buttonLabel: 'Generate Purchase Order',
      applied: false,
      handler: 'applyReorderRecommendation'
    },
    {
      id: 'REC-03',
      type: 'bottleneck',
      tag: 'Picking Bottleneck',
      title: 'Congestion Detected in Aisle 4 (+35% Time)',
      body: 'Average pick dwell time in Aisle 4 is 17.2 mins (Warehouse average: 9.4 mins) due to concentrated high-velocity SKUs.',
      actionText: 'Re-route upcoming batch pickers through Corridor B and split dual-item pick waves.',
      buttonLabel: 'Optimize Picking Waves',
      applied: false,
      handler: 'applyBottleneckOptimization'
    }
  ],

  // Notifications
  notifications: [
    { id: 'N1', type: 'alert', title: 'Inventory Shortage Alert', text: 'SKU-A102 inventory scarcity conflict on Order #1042 vs #1051.', time: '2 mins ago', unread: true },
    { id: 'N2', type: 'exception', title: 'Missing Item Incident EX-204', text: 'Item reported missing in Rack B2. AI recommends Bin B3.', time: '12 mins ago', unread: true },
    { id: 'N3', type: 'dispatch', title: 'Order #1053 Dispatched', text: 'DHL Express manifested and loaded onto Bay 02.', time: '35 mins ago', unread: true },
    { id: 'N4', type: 'info', title: 'Inbound PO-802 Arriving', text: '25x SKU-A102 arriving at Inbound Staging Dock in 45 mins.', time: '1 hr ago', unread: false }
  ],

  // Live Activity Audit Feed
  activityStream: [
    { time: '10:42 AM', icon: 'success', text: 'Order #1042 priority score computed at <strong>92 (CRITICAL)</strong>' },
    { time: '10:39 AM', icon: 'warning', text: 'SKU-A102 inventory conflict detected. Scarcity engine initiated.' },
    { time: '10:35 AM', icon: 'success', text: 'Order #1044 passed 5-Point Quality Check. Staged for FedEx.' },
    { time: '10:31 AM', icon: 'danger', text: 'Exception EX-204 logged: Missing item in Aisle 4 / Rack B2.' },
    { time: '10:25 AM', icon: 'purple', text: 'Order #1053 manifested and handed over to DHL Express.' },
    { time: '10:18 AM', icon: 'info', text: 'Picker Marcus Vance assigned to Order #1042 optimized route.' }
  ],

  // Simulation state
  simRunning: true,
  simTimer: null,
  activeView: 'dashboard'
};

// ==========================================================================
// 2. INITIALIZATION & VIEW CONTROLLERS
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initGlobalSearch();
  initLiveClockAndSimulation();
  renderAllModules();
  initCharts();
  bindEventHandlers();
});

function initTheme() {
  const savedTheme = localStorage.getItem('smartstock_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('smartstock_theme', next);
      updateThemeIcon(next);
      showToast(`Switched to ${next.toUpperCase()} Mode`, 'info');
      // Refresh charts for theme contrast
      initCharts();
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.getElementById('themeIcon');
  if (!icon) return;
  if (theme === 'dark') {
    icon.className = 'fa-solid fa-moon';
  } else {
    icon.className = 'fa-solid fa-sun';
  }
}

function initNavigation() {
  const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const view = link.getAttribute('data-view');
      switchView(view);
      closeMobileSidebar();
    });
  });

  // Mobile Drawer Toggle
  const mobileToggle = document.getElementById('mobileToggleBtn');
  const mobileClose = document.getElementById('mobileCloseBtn');
  const sidebar = document.getElementById('appSidebar');

  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener('click', () => sidebar.classList.add('open'));
  }
  if (mobileClose && sidebar) {
    mobileClose.addEventListener('click', () => sidebar.classList.remove('open'));
  }

  // Notification Drawer Panel Toggle
  const notifBtn = document.getElementById('notifTriggerBtn');
  const notifPanel = document.getElementById('notificationPanel');
  if (notifBtn && notifPanel) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifPanel.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!notifPanel.contains(e.target) && !notifBtn.contains(e.target)) {
        notifPanel.classList.remove('show');
      }
    });
  }
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('appSidebar');
  if (sidebar) sidebar.classList.remove('open');
}

function switchView(viewName) {
  WarehouseDB.activeView = viewName;
  
  // Hide all sections
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  
  // Show target section
  const targetSec = document.getElementById(`view-${viewName}`);
  if (targetSec) {
    targetSec.classList.add('active');
  }

  // Update nav links
  document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-view') === viewName);
  });

  // Update breadcrumb
  const viewTitles = {
    'dashboard': 'Operations Dashboard',
    'decision-engine': 'AI Decision Engine',
    'orders': 'Orders & SLA Queue',
    'inventory': 'Inventory & Stock Positions',
    'allocation': 'Inventory Allocation Engine',
    'picking': 'Smart Picking & 2D Map',
    'packing': 'Packing & Quality Control (QC)',
    'exceptions': 'Warehouse Exception Center',
    'dispatch': 'Dispatch & Carrier Manifests',
    'restock': 'Demand Forecast & Reorder',
    'analytics': 'Analytics & Heatmaps'
  };

  const breadcrumb = document.getElementById('currentViewName');
  if (breadcrumb) {
    breadcrumb.textContent = viewTitles[viewName] || 'Operations';
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-render components for active view
  if (viewName === 'analytics') {
    setTimeout(initCharts, 50);
  }
}

// ==========================================================================
// 3. CORE RENDERING ENGINE FOR ALL VIEWS
// ==========================================================================
function renderAllModules() {
  renderKPICards();
  renderRecommendations();
  renderOrdersTable();
  renderInventoryTable();
  renderAllocationLedger();
  renderPickersTable();
  renderExceptions();
  renderDispatchTable();
  renderRestockTable();
  renderActivityFeed();
  renderNotifications();
  renderPipelineCounts();
}

// --- KPI Summary Cards ---
function renderKPICards() {
  const totalOrders = WarehouseDB.orders.length;
  const urgentOrders = WarehouseDB.orders.filter(o => o.priority === 'Critical' || o.priorityScore >= 85).length;
  const totalAvailStock = WarehouseDB.products.reduce((acc, p) => acc + p.available, 0);
  const lowStockCount = WarehouseDB.products.filter(p => p.available > 0 && p.available <= p.reorderLevel).length;
  const outStockCount = WarehouseDB.products.filter(p => p.available === 0).length;
  const pendingPicks = WarehouseDB.orders.filter(o => o.status === 'Picking' || o.status === 'Allocated').length;
  const pendingPacks = WarehouseDB.orders.filter(o => o.status === 'Packing' || o.status === 'Quality Check').length;
  const readyDispatch = WarehouseDB.orders.filter(o => o.status === 'Ready to Dispatch').length;
  const activeExceptions = WarehouseDB.exceptions.filter(e => e.status === 'Awaiting Resolution').length;
  const todayDispatched = WarehouseDB.orders.filter(o => o.status === 'Dispatched' || o.status === 'Completed').length;

  setElemText('kpiTotalOrders', totalOrders);
  setElemText('kpiUrgentOrders', urgentOrders);
  setElemText('kpiAvailableStock', totalAvailStock.toLocaleString());
  setElemText('kpiLowStock', lowStockCount);
  setElemText('kpiOutOfStock', outStockCount);
  setElemText('kpiPendingPicking', pendingPicks);
  setElemText('kpiPendingPacking', pendingPacks);
  setElemText('kpiReadyDispatch', readyDispatch);
  setElemText('kpiExceptions', activeExceptions);
  setElemText('kpiTodayDispatches', todayDispatched);

  // Sidebar badges
  setElemText('badgeTotalOrders', totalOrders);
  setElemText('badgeUrgentOrders', urgentOrders);
  setElemText('badgeLowStock', lowStockCount);
  setElemText('badgePendingPicks', pendingPicks);
  setElemText('badgePendingPacks', pendingPacks);
  setElemText('badgeExceptions', activeExceptions);
  setElemText('badgeReadyDispatch', readyDispatch);
  setElemText('badgeRecommendations', WarehouseDB.recommendations.filter(r => !r.applied).length);
}

// --- AI Recommendations Cards ---
function renderRecommendations() {
  const container = document.getElementById('dashboardRecGrid');
  const directivesContainer = document.getElementById('aiDirectivesContainer');
  
  if (!container && !directivesContainer) return;

  const html = WarehouseDB.recommendations.map(rec => `
    <div class="rec-card ${rec.type}">
      <div>
        <div class="rec-header">
          <span class="rec-tag ${rec.type}"><i class="fa-solid fa-triangle-exclamation"></i> ${rec.tag}</span>
          <span class="rec-time"><i class="fa-solid fa-bolt"></i> Real-Time AI</span>
        </div>
        <div class="rec-title">${rec.title}</div>
        <div class="rec-body">${rec.body}</div>
        <div class="rec-action-box">
          <div class="rec-action-label">Recommended Action:</div>
          <div class="rec-action-text">${rec.actionText}</div>
        </div>
      </div>
      <button class="btn btn-sm ${rec.applied ? 'btn-secondary' : 'btn-primary'}" onclick="${rec.handler}('${rec.id}')" ${rec.applied ? 'disabled' : ''}>
        <i class="fa-solid ${rec.applied ? 'fa-check' : 'fa-wand-magic-sparkles'}"></i> ${rec.applied ? 'Applied Successfully' : rec.buttonLabel}
      </button>
    </div>
  `).join('');

  if (container) container.innerHTML = html;
  if (directivesContainer) directivesContainer.innerHTML = html;
}

// --- Orders Management Table ---
function renderOrdersTable() {
  const tbody = document.getElementById('ordersTableBody');
  if (!tbody) return;

  const searchVal = (document.getElementById('orderSearchInput')?.value || '').toLowerCase();
  const priorityFilter = document.getElementById('orderPriorityFilter')?.value || 'All';
  const statusFilter = document.getElementById('orderStatusFilter')?.value || 'All';
  const sortFilter = document.getElementById('orderSortFilter')?.value || 'priority-desc';

  let list = [...WarehouseDB.orders];

  // Filtering
  if (searchVal) {
    list = list.filter(o => 
      o.id.toLowerCase().includes(searchVal) ||
      o.customer.toLowerCase().includes(searchVal) ||
      o.items.some(i => i.sku.toLowerCase().includes(searchVal) || i.name.toLowerCase().includes(searchVal))
    );
  }

  if (priorityFilter !== 'All') {
    list = list.filter(o => o.priority === priorityFilter);
  }

  if (statusFilter !== 'All') {
    list = list.filter(o => o.status === statusFilter);
  }

  // Sorting
  if (sortFilter === 'priority-desc') {
    list.sort((a, b) => b.priorityScore - a.priorityScore);
  } else if (sortFilter === 'priority-asc') {
    list.sort((a, b) => a.priorityScore - b.priorityScore);
  } else if (sortFilter === 'date-desc') {
    list.sort((a, b) => b.id.localeCompare(a.id));
  } else if (sortFilter === 'date-asc') {
    list.sort((a, b) => a.id.localeCompare(b.id));
  }

  setElemText('ordersCountDisplay', list.length);

  tbody.innerHTML = list.map(o => {
    const priorityClass = o.priority.toLowerCase();
    const statusSlug = o.status.toLowerCase().replace(/\s+/g, '-');
    const itemsSummary = o.items.map(i => `${i.qty}x ${i.sku}`).join(', ');

    return `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>
          <div>${o.customer}</div>
          <span style="font-size: 0.7rem; color: var(--text-muted);">${o.tier} Tier • ${o.urgency}</span>
        </td>
        <td style="font-family: var(--font-mono); font-size: 0.75rem;">${o.orderDate}</td>
        <td>
          <span class="score-pill ${priorityClass}">
            ${o.priorityScore} • ${o.priority.toUpperCase()}
          </span>
        </td>
        <td style="max-width: 180px; font-size: 0.75rem;">
          <div title="${itemsSummary}" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${itemsSummary}</div>
          <span style="color: var(--accent-cyan);">${o.items.reduce((s, i) => s + i.qty, 0)} Total Units</span>
        </td>
        <td>
          <span class="status-badge ${statusSlug}">${o.status}</span>
        </td>
        <td><span style="font-size: 0.75rem; color: var(--status-success);">${o.paymentStatus}</span></td>
        <td style="font-size: 0.75rem;">${o.expectedDispatch}</td>
        <td style="font-size: 0.75rem; font-weight: 600;">${o.assignedPicker}</td>
        <td class="text-right">
          <button class="btn btn-xs btn-outline-secondary" onclick="viewOrderDetails('${o.id}')" title="Inspect Order Details">
            <i class="fa-solid fa-eye"></i> View
          </button>
          ${o.status === 'Ready to Dispatch' ? `
            <button class="btn btn-xs btn-success" onclick="dispatchSingleOrder('${o.id}')" title="Dispatch Carrier Package">
              <i class="fa-solid fa-truck"></i> Dispatch
            </button>
          ` : ''}
        </td>
      </tr>
    `;
  }).join('');
}

// --- Inventory Management Table ---
function renderInventoryTable() {
  const tbody = document.getElementById('inventoryTableBody');
  if (!tbody) return;

  const searchVal = (document.getElementById('inventorySearchInput')?.value || '').toLowerCase();
  const catFilter = document.getElementById('inventoryCategoryFilter')?.value || 'All';
  const statusFilter = document.getElementById('inventoryStatusFilter')?.value || 'All';

  let list = [...WarehouseDB.products];

  if (searchVal) {
    list = list.filter(p => 
      p.sku.toLowerCase().includes(searchVal) ||
      p.name.toLowerCase().includes(searchVal) ||
      p.location.toLowerCase().includes(searchVal)
    );
  }

  if (catFilter !== 'All') {
    list = list.filter(p => p.category === catFilter);
  }

  if (statusFilter !== 'All') {
    if (statusFilter === 'Healthy') list = list.filter(p => p.available > p.reorderLevel);
    else if (statusFilter === 'Low Stock') list = list.filter(p => p.available > 0 && p.available <= p.reorderLevel);
    else if (statusFilter === 'Out of Stock') list = list.filter(p => p.available === 0);
    else if (statusFilter === 'Damaged') list = list.filter(p => p.damaged > 0);
    else if (statusFilter === 'Incoming') list = list.filter(p => p.incoming > 0);
  }

  setElemText('inventoryCountDisplay', list.length);

  tbody.innerHTML = list.map(p => {
    let statusBadge = '';
    if (p.available === 0) {
      statusBadge = '<span class="status-badge exception">🔴 Out of Stock</span>';
    } else if (p.available <= p.reorderLevel) {
      statusBadge = '<span class="status-badge" style="background: var(--status-warning-bg); color: var(--status-warning);">🟡 Low Stock</span>';
    } else {
      statusBadge = '<span class="status-badge qc-passed">🟢 Healthy</span>';
    }

    return `
      <tr>
        <td><strong style="font-family: var(--font-mono);">${p.sku}</strong></td>
        <td>
          <div style="font-weight: 600;">${p.name}</div>
          <span style="font-size: 0.7rem; color: var(--text-muted);">${p.category} • $${p.unitCost.toFixed(2)}</span>
        </td>
        <td style="font-size: 0.75rem;"><i class="fa-solid fa-location-dot" style="color: var(--accent-cyan);"></i> ${p.location}</td>
        <td><strong style="font-size: 0.95rem; color: ${p.available <= p.reorderLevel ? 'var(--status-warning)' : 'var(--text-primary)'};">${p.available}</strong></td>
        <td style="color: var(--accent-cyan); font-weight: 600;">${p.reserved}</td>
        <td style="color: ${p.damaged > 0 ? 'var(--status-danger)' : 'var(--text-muted)'}; font-weight: 600;">${p.damaged}</td>
        <td style="font-family: var(--font-mono); font-size: 0.8rem;">${p.reorderLevel}</td>
        <td><span style="font-size: 0.75rem; color: ${p.incoming > 0 ? 'var(--accent-cyan)' : 'var(--text-muted)'}; font-weight: 600;">${p.incoming > 0 ? `+${p.incoming} PO` : '0'}</span></td>
        <td>${statusBadge}</td>
        <td class="text-right">
          <button class="btn btn-xs btn-outline-primary" onclick="quickRestockSKU('${p.sku}')" title="Generate Restock Order">
            <i class="fa-solid fa-cart-plus"></i> Reorder
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

// --- Allocation Ledger Table ---
function renderAllocationLedger() {
  const tbody = document.getElementById('allocationLedgerBody');
  if (!tbody) return;

  const rows = [];
  WarehouseDB.orders.forEach(order => {
    order.items.forEach(item => {
      rows.push({
        orderId: order.id,
        customer: order.customer,
        priority: order.priority,
        priorityScore: order.priorityScore,
        sku: item.sku,
        name: item.name,
        qty: item.qty,
        allocated: item.allocated,
        pending: item.qty - item.allocated,
        rationale: order.allocationRationale
      });
    });
  });

  tbody.innerHTML = rows.map(r => `
    <tr>
      <td><strong>${r.orderId}</strong></td>
      <td>
        <span class="score-pill ${r.priority.toLowerCase()}">${r.priorityScore} • ${r.priority}</span>
      </td>
      <td>
        <strong style="font-family: var(--font-mono);">${r.sku}</strong>
        <div style="font-size: 0.7rem; color: var(--text-muted);">${r.name}</div>
      </td>
      <td style="font-weight: 600;">${r.qty}</td>
      <td style="color: var(--status-success); font-weight: 700;">${r.allocated}</td>
      <td style="color: ${r.pending > 0 ? 'var(--status-warning)' : 'var(--text-muted)'}; font-weight: 600;">${r.pending > 0 ? `${r.pending} (Inbound PO)` : '0'}</td>
      <td>
        ${r.allocated === r.qty ? '<span class="status-badge qc-passed">100% Allocated</span>' : '<span class="status-badge" style="background: var(--status-warning-bg); color: var(--status-warning);">Partial Allocation</span>'}
      </td>
      <td style="font-size: 0.75rem; color: var(--text-secondary); max-width: 260px;">${r.rationale}</td>
      <td class="text-right">
        <button class="btn btn-xs btn-outline-secondary" onclick="viewOrderDetails('${r.orderId}')">Inspect</button>
      </td>
    </tr>
  `).join('');
}

// --- Pickers Table ---
function renderPickersTable() {
  const tbody = document.getElementById('pickersTableBody');
  if (!tbody) return;

  tbody.innerHTML = WarehouseDB.pickers.map(p => `
    <tr>
      <td>
        <div style="font-weight: 700;">${p.name}</div>
        <span style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-muted);">${p.id}</span>
      </td>
      <td>
        <span class="status-badge ${p.status === 'Picking' ? 'picking' : p.status === 'Assigned' ? 'allocated' : 'created'}">${p.status}</span>
      </td>
      <td><strong style="color: var(--accent-cyan);">${p.currentOrder}</strong></td>
      <td style="font-size: 0.75rem;">${p.zone}</td>
      <td style="font-weight: 700; font-family: var(--font-mono);">${p.picksToday} Items</td>
      <td><span style="color: var(--status-success); font-weight: 700;">${p.speedRating}</span></td>
      <td class="text-right">
        <button class="btn btn-xs btn-outline-primary" onclick="rebalancePicker('${p.id}')">
          <i class="fa-solid fa-arrows-split-up-and-left"></i> Rebalance
        </button>
      </td>
    </tr>
  `).join('');
}

// --- Exceptions Center 4-Tier Cards ---
function renderExceptions() {
  const container = document.getElementById('exceptionsContainer');
  if (!container) return;

  const active = WarehouseDB.exceptions.filter(e => e.status === 'Awaiting Resolution').length;
  setElemText('exActiveCount', active);
  setElemText('exAwaitingCount', active);

  container.innerHTML = WarehouseDB.exceptions.map(ex => `
    <div class="exception-card-4tier ${ex.severity === 'Critical' ? 'critical-tier' : ''}">
      <div class="ex-header-bar">
        <div class="ex-id-title">
          <i class="fa-solid fa-triangle-exclamation text-danger"></i>
          <span>${ex.id} — ${ex.type} (Order ${ex.orderId} • ${ex.sku})</span>
        </div>
        <div style="display: flex; gap: 0.5rem; align-items: center;">
          <span class="status-badge ${ex.status === 'Resolved' ? 'qc-passed' : 'exception'}">${ex.status}</span>
          <span style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-muted);">${ex.timestamp}</span>
        </div>
      </div>

      <div class="tier-columns-grid">
        <!-- 1. Problem -->
        <div class="tier-col">
          <div class="tier-header problem"><i class="fa-solid fa-circle-xmark"></i> 1. Problem</div>
          <div class="tier-content">${ex.problem}</div>
        </div>

        <!-- 2. Impact -->
        <div class="tier-col">
          <div class="tier-header impact"><i class="fa-solid fa-burst"></i> 2. Impact</div>
          <div class="tier-content">${ex.impact}</div>
        </div>

        <!-- 3. System Diagnostic Analysis -->
        <div class="tier-col">
          <div class="tier-header analysis"><i class="fa-solid fa-brain"></i> 3. AI Diagnostic</div>
          <div class="tier-content">${ex.analysis}</div>
        </div>

        <!-- 4. Recommended Decision -->
        <div class="tier-col">
          <div class="tier-header resolution"><i class="fa-solid fa-circle-check"></i> 4. AI Recommendation</div>
          <div class="tier-content">${ex.recommendation}</div>
        </div>
      </div>

      <div class="ex-footer-action-bar">
        <span style="font-size: 0.75rem; color: var(--text-secondary);">
          <i class="fa-solid fa-shield-halved text-cyan"></i> Root Cause: System auto-diagnostic verified inventory records.
        </span>
        ${ex.status !== 'Resolved' ? `
          <button class="btn btn-sm btn-success" onclick="resolveExceptionAction('${ex.id}', '${ex.actionType}')">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Apply AI Decision & Resolve
          </button>
        ` : `
          <span class="status-badge qc-passed"><i class="fa-solid fa-check"></i> Incident Resolved</span>
        `}
      </div>
    </div>
  `).join('');
}

// --- Dispatch Table ---
function renderDispatchTable() {
  const tbody = document.getElementById('dispatchTableBody');
  if (!tbody) return;

  const orders = WarehouseDB.orders.filter(o => 
    o.status === 'Ready to Dispatch' || 
    o.status === 'Dispatched' || 
    o.status === 'Completed' ||
    o.status === 'Packing'
  );

  tbody.innerHTML = orders.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.customer}</td>
      <td style="font-size: 0.75rem;">${o.packageType}</td>
      <td style="font-weight: 600; color: var(--accent-cyan);">${o.carrier}</td>
      <td style="font-family: var(--font-mono); font-size: 0.75rem;">${o.trackingNumber}</td>
      <td style="font-size: 0.75rem;">${o.expectedDispatch}</td>
      <td style="font-size: 0.75rem;">Today by 18:00</td>
      <td>
        <span class="status-badge ${o.status === 'Dispatched' ? 'dispatched' : o.status === 'Ready to Dispatch' ? 'ready' : 'packing'}">${o.status}</span>
      </td>
      <td class="text-right">
        <button class="btn btn-xs btn-outline-secondary" onclick="viewShippingLabel('${o.id}')" title="Print/View Shipping Label">
          <i class="fa-solid fa-barcode"></i> Label
        </button>
        ${o.status === 'Ready to Dispatch' ? `
          <button class="btn btn-xs btn-success" onclick="dispatchSingleOrder('${o.id}')">
            <i class="fa-solid fa-truck-fast"></i> Ship
          </button>
        ` : ''}
      </td>
    </tr>
  `).join('');
}

// --- Restock Table ---
function renderRestockTable() {
  const tbody = document.getElementById('restockTableBody');
  if (!tbody) return;

  tbody.innerHTML = WarehouseDB.products.map(p => {
    const doir = p.dailyDemand > 0 ? (p.available / p.dailyDemand).toFixed(1) : '99';
    const isUrgent = parseFloat(doir) <= p.leadTimeDays;
    const suggestedPO = (p.dailyDemand * 7) + p.reorderLevel;

    return `
      <tr>
        <td><strong style="font-family: var(--font-mono);">${p.sku}</strong></td>
        <td>
          <div style="font-weight: 600;">${p.name}</div>
          <span style="font-size: 0.7rem; color: var(--text-muted);">${p.category}</span>
        </td>
        <td><strong style="font-size: 0.95rem;">${p.available}</strong></td>
        <td style="font-family: var(--font-mono);">${p.dailyDemand} / day</td>
        <td>
          <span style="font-weight: 700; color: ${isUrgent ? 'var(--status-danger)' : 'var(--text-primary)'};">
            ${doir} Days
          </span>
        </td>
        <td style="font-family: var(--font-mono);">${p.leadTimeDays} Days</td>
        <td>
          ${isUrgent ? `
            <span class="score-pill critical">🚨 REORDER NOW</span>
          ` : `
            <span class="score-pill low">🟢 Adequate</span>
          `}
        </td>
        <td style="font-weight: 700; color: var(--accent-cyan); font-family: var(--font-mono);">${suggestedPO} Units</td>
        <td class="text-right">
          <button class="btn btn-xs ${isUrgent ? 'btn-primary' : 'btn-outline-secondary'}" onclick="generatePurchaseOrder('${p.sku}', ${suggestedPO})">
            <i class="fa-solid fa-file-invoice"></i> Create PO
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

// --- Real-time Activity Feed ---
function renderActivityFeed() {
  const feed = document.getElementById('liveActivityFeed');
  if (!feed) return;

  feed.innerHTML = WarehouseDB.activityStream.map(act => `
    <div class="activity-item">
      <span class="act-time">${act.time}</span>
      <i class="fa-solid fa-${act.icon === 'success' ? 'circle-check' : act.icon === 'warning' ? 'triangle-exclamation' : act.icon === 'danger' ? 'circle-xmark' : act.icon === 'purple' ? 'truck-fast' : 'bolt'} act-icon ${act.icon}"></i>
      <div class="act-text">${act.text}</div>
    </div>
  `).join('');
}

// --- Notifications ---
function renderNotifications() {
  const container = document.getElementById('notifListContainer');
  if (!container) return;

  const unreadCount = WarehouseDB.notifications.filter(n => n.unread).length;
  setElemText('notifCountBadge', unreadCount);
  setElemText('notifTotalCount', WarehouseDB.notifications.length);

  container.innerHTML = WarehouseDB.notifications.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}" onclick="markNotificationRead('${n.id}')">
      <div class="notif-icon ${n.type}">
        <i class="fa-solid fa-${n.type === 'alert' ? 'triangle-exclamation' : n.type === 'exception' ? 'circle-xmark' : n.type === 'dispatch' ? 'truck-fast' : 'info'}"></i>
      </div>
      <div class="notif-content">
        <div class="notif-title">${n.title}</div>
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    </div>
  `).join('');
}

// --- Pipeline Counts ---
function renderPipelineCounts() {
  const created = WarehouseDB.orders.filter(o => o.status === 'Created' || o.status === 'Inventory Check').length;
  const allocated = WarehouseDB.orders.filter(o => o.status === 'Allocated').length;
  const picking = WarehouseDB.orders.filter(o => o.status === 'Picking').length;
  const packing = WarehouseDB.orders.filter(o => o.status === 'Packing' || o.status === 'Quality Check').length;
  const ready = WarehouseDB.orders.filter(o => o.status === 'Ready to Dispatch').length;
  const dispatched = WarehouseDB.orders.filter(o => o.status === 'Dispatched' || o.status === 'Completed').length;

  setElemText('pipeCreated', created);
  setElemText('pipeAllocated', allocated);
  setElemText('pipePicking', picking);
  setElemText('pipePacking', packing);
  setElemText('pipeReady', ready);
  setElemText('pipeDispatched', dispatched);
}

// ==========================================================================
// 4. SMART DECISION ENGINE & DYNAMIC ALLOCATION ACTIONS
// ==========================================================================
function calculatePriorityScore(tier, urgency, orderAgeHours = 1.0, hasStock = true) {
  // Customer Tier (40%)
  const tierScores = { 'Enterprise': 100, 'VIP': 80, 'Standard': 50, 'Economy': 25 };
  const tierScore = (tierScores[tier] || 50) * 0.40;

  // Delivery Urgency (30%)
  const urgencyScores = { 'Same-Day': 100, 'Next-Day': 80, 'Standard-2Day': 50, 'Ground-5Day': 20 };
  const urgencyScore = (urgencyScores[urgency] || 50) * 0.30;

  // Order Age (20%) - older gets higher score up to 100
  const ageFactor = Math.min(100, Math.round(orderAgeHours * 25));
  const ageScore = ageFactor * 0.20;

  // Stock Availability (10%)
  const stockScore = (hasStock ? 100 : 40) * 0.10;

  const totalScore = Math.round(tierScore + urgencyScore + ageScore + stockScore);
  let priority = 'Low';
  if (totalScore >= 85) priority = 'Critical';
  else if (totalScore >= 70) priority = 'High';
  else if (totalScore >= 50) priority = 'Medium';

  return { totalScore, priority };
}

// Apply Recommendation 1: Smart Scarcity Allocation
function applyAllocationRecommendation(recId) {
  const rec = WarehouseDB.recommendations.find(r => r.id === recId);
  if (rec) rec.applied = true;

  // Order 1042 gets 7 allocated, Order 1051 gets 0 allocated
  const o1042 = WarehouseDB.orders.find(o => o.id === '#1042');
  const o1051 = WarehouseDB.orders.find(o => o.id === '#1051');

  if (o1042) {
    const item = o1042.items.find(i => i.sku === 'SKU-A102');
    if (item) item.allocated = 7;
    o1042.status = 'Picking';
  }
  if (o1051) {
    const item = o1051.items.find(i => i.sku === 'SKU-A102');
    if (item) item.allocated = 0;
    o1051.status = 'Allocated';
  }

  logActivity('success', 'AI Decision Applied: 7 units of SKU-A102 allocated to Enterprise Order #1042. Order #1051 queued for PO-802.');
  showToast('AI Allocation Applied: Priority Order #1042 allocated scarce stock', 'success');
  
  renderAllModules();
}

// Apply Recommendation 2: Auto Purchase Order
function applyReorderRecommendation(recId) {
  const rec = WarehouseDB.recommendations.find(r => r.id === recId);
  if (rec) rec.applied = true;

  const prod = WarehouseDB.products.find(p => p.sku === 'SKU-B204');
  if (prod) prod.incoming += 50;

  logActivity('info', 'AI Reorder Triggered: Purchase Order PO-904 generated for 50x SKU-B204.');
  showToast('Purchase Order PO-904 (+50 Units) successfully created', 'success');

  renderAllModules();
}

// Apply Recommendation 3: Picking Bottleneck Optimization
function applyBottleneckOptimization(recId) {
  const rec = WarehouseDB.recommendations.find(r => r.id === recId);
  if (rec) rec.applied = true;

  logActivity('purple', 'Aisle 4 congestion resolved: AI split pick batches across Outer Corridor B.');
  showToast('Picking routes rebalanced: Estimated 38% transit time saved', 'info');

  renderAllModules();
}

function reRunAIDecisionEngine() {
  WarehouseDB.recommendations.forEach(r => r.applied = false);
  showToast('AI Decision Rules re-evaluated across all warehouse constraints', 'info');
  renderAllModules();
}

// Resolve Exception Action
function resolveExceptionAction(exId, actionType) {
  const ex = WarehouseDB.exceptions.find(e => e.id === exId);
  if (!ex) return;

  ex.status = 'Resolved';

  if (actionType === 'reroute-b3') {
    logActivity('success', `Exception ${exId} Resolved: Picker re-routed to Bin B3. 2x SKU-C301 retrieved.`);
    showToast(`Exception ${exId} Resolved: SKU retrieved from alternative Location B3`, 'success');
  } else if (actionType === 'quarantine-sub') {
    logActivity('success', `Exception ${exId} Resolved: Damaged unit moved to QA Quarantine. Pristine unit re-allocated.`);
    showToast(`Exception ${exId} Resolved: Reserve buffer unit allocated to Order #1057`, 'success');
  } else {
    showToast(`Exception ${exId} marked as Resolved`, 'success');
  }

  renderAllModules();
}

// ==========================================================================
// 5. 2D WAREHOUSE PICKING MAP & TSP ROUTE OPTIMIZATION
// ==========================================================================
function updatePickingMapRoute(orderId) {
  const order = WarehouseDB.orders.find(o => o.id === (orderId.startsWith('#') ? orderId : `#${orderId}`));
  if (!order) return;

  const assignedPicker = WarehouseDB.pickers.find(p => p.currentOrder === order.id) || WarehouseDB.pickers[0];

  setElemText('routeDistance', '48 meters');
  setElemText('routeEstTime', '3.5 minutes');
  setElemText('routeSavings', '⚡ 41% Transit Time');
  setElemText('routeAssignedPicker', assignedPicker.name);
}

// ==========================================================================
// 6. PACKING & QUALITY CHECK (QC) WORKFLOW
// ==========================================================================
function executeQCPass(orderId) {
  const order = WarehouseDB.orders.find(o => o.id === (orderId.startsWith('#') ? orderId : `#${orderId}`));
  if (!order) return;

  order.status = 'Ready to Dispatch';
  logActivity('success', `Quality Check PASSED for Order ${order.id}. All 5 verification gates satisfied.`);
  showToast(`QC PASSED: Order ${order.id} is ready for dispatch!`, 'success');

  // Trigger celebration confetti
  if (typeof confetti === 'function') {
    confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
  }

  renderAllModules();
}

function executeQCFail(orderId) {
  const order = WarehouseDB.orders.find(o => o.id === (orderId.startsWith('#') ? orderId : `#${orderId}`));
  if (!order) return;

  order.status = 'Exception';
  const newExId = `EX-${Math.floor(200 + Math.random() * 800)}`;
  WarehouseDB.exceptions.unshift({
    id: newExId,
    orderId: order.id,
    sku: order.items[0]?.sku || 'SKU-GEN',
    type: 'Quality Failure',
    severity: 'High',
    status: 'Awaiting Resolution',
    timestamp: getSimTime(),
    problem: `Failed QC Inspection during packing checklist for Order ${order.id}.`,
    impact: 'Dispatch held until physical re-inspection.',
    analysis: 'Barcode label mismatch or minor packaging cosmetic tear identified.',
    recommendation: 'Re-pack item with fresh exterior carton and re-print FedEx label.',
    actionType: 'repack'
  });

  logActivity('danger', `Quality Check FAILED for Order ${order.id}. Exception ticket ${newExId} created.`);
  showToast(`QC FAILED: Exception ${newExId} logged for Order ${order.id}`, 'danger');

  renderAllModules();
  switchView('exceptions');
}

// ==========================================================================
// 7. DISPATCH ACTIONS & SHIPPING LABELS
// ==========================================================================
function dispatchSingleOrder(orderId) {
  const order = WarehouseDB.orders.find(o => o.id === (orderId.startsWith('#') ? orderId : `#${orderId}`));
  if (!order) return;

  order.status = 'Dispatched';
  order.expectedDispatch = `Dispatched at ${getSimTime()}`;

  // Decrement inventory
  order.items.forEach(item => {
    const prod = WarehouseDB.products.find(p => p.sku === item.sku);
    if (prod) {
      prod.available = Math.max(0, prod.available - item.allocated);
      prod.reserved = Math.max(0, prod.reserved - item.allocated);
    }
  });

  logActivity('purple', `Order ${order.id} manifested & dispatched via ${order.carrier} (${order.trackingNumber})`);
  showToast(`Order ${order.id} successfully dispatched! Tracking: ${order.trackingNumber}`, 'success');

  renderAllModules();
}

function dispatchAllReadyOrders() {
  const ready = WarehouseDB.orders.filter(o => o.status === 'Ready to Dispatch');
  if (ready.length === 0) {
    showToast('No orders currently in Ready to Dispatch status', 'info');
    return;
  }

  ready.forEach(o => dispatchSingleOrder(o.id));
  showToast(`Dispatched ${ready.length} orders across FedEx and DHL carriers!`, 'success');
}

function viewShippingLabel(orderId) {
  const order = WarehouseDB.orders.find(o => o.id === (orderId.startsWith('#') ? orderId : `#${orderId}`));
  if (!order) return;

  const modal = document.getElementById('shippingLabelModal');
  const body = document.getElementById('shippingLabelBody');
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="background: #fff; color: #000; padding: 1.5rem; border-radius: 8px; border: 2px solid #000; font-family: monospace;">
      <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #000; padding-bottom: 0.5rem; margin-bottom: 0.75rem;">
        <div>
          <h2 style="font-size: 1.4rem; font-weight: 900; margin: 0;">${order.carrier.toUpperCase()}</h2>
          <span style="font-size: 0.75rem;">PRIORITY OVERNIGHT SERVICE</span>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 1.2rem; font-weight: 900;">HUB ALPHA-4</div>
          <span style="font-size: 0.75rem;">BAY DOCK 02</span>
        </div>
      </div>

      <div style="margin-bottom: 1rem; font-size: 0.85rem;">
        <div><strong>SHIP TO:</strong></div>
        <div style="font-size: 1.1rem; font-weight: bold;">${order.customer}</div>
        <div>Fulfillment Order Ref: ${order.id}</div>
        <div>Weight: 3.8 KG | Pcs: ${order.items.length}</div>
      </div>

      <!-- Barcode simulation -->
      <div style="text-align: center; padding: 1rem 0; border: 1px dashed #333; margin-bottom: 1rem; background: #f8fafc;">
        <div style="font-size: 1.8rem; letter-spacing: 0.25em; font-weight: bold;">||| | |||| || ||||| ||| ||</div>
        <div style="font-family: var(--font-mono); font-size: 0.95rem; font-weight: bold; margin-top: 0.25rem;">TRK# ${order.trackingNumber}</div>
      </div>

      <div style="font-size: 0.75rem; color: #555; display: flex; justify-content: space-between;">
        <span>SmartStock AI Autonomous Dispatch</span>
        <span>${getSimTime()} • Passed 5-Point QC</span>
      </div>
    </div>
  `;

  openModal('shippingLabelModal');
}

function printShippingLabel() {
  showToast('Shipping label sent to Zebra Industrial Thermal Printer #02', 'success');
  closeModal('shippingLabelModal');
}

// ==========================================================================
// 8. 15-STEP INTERACTIVE GUIDED DEMO SCENARIO ENGINE
// ==========================================================================
let currentDemoStep = 1;
let demoAutoPlayInterval = null;

const demoStepsData = [
  {
    step: 1,
    title: '1. Urgent Order #1042 Arrives (Apex Logistics - Enterprise Tier)',
    body: `
      <div class="demo-narrative">
        <p>A new customer order <strong>#1042</strong> arrives at 10:40 AM requesting <strong>10 units of SKU-A102 (Wireless Keyboard)</strong>, 2x USB-C Hubs, and 1x Laptop Stand.</p>
        <div class="demo-highlight-box mt-2">
          <strong>Order Priority Engine Evaluation:</strong><br>
          Customer Tier (Enterprise 100 × 0.40) + Delivery Urgency (Same-Day 100 × 0.30) + Order Age (100 × 0.20) + Stock (80 × 0.10) = <span class="score-pill critical">92 / 100 (CRITICAL)</span>
        </div>
      </div>
    `,
    log: '[ORDER_INFLOW] Order #1042 ingested into memory queue. Initial priority score: 92 (CRITICAL).'
  },
  {
    step: 2,
    title: '2. Physical Inventory Check Detects Scarcity Deficit',
    body: `
      <div class="demo-narrative">
        <p>The warehouse inventory engine inspects available physical stock in <strong>Aisle 4 / Rack A2</strong>.</p>
        <div class="demo-highlight-box mt-2" style="border-left-color: var(--status-warning);">
          <strong>Physical Stock Deficit Identified:</strong><br>
          • SKU-A102 Physical Available: <strong>7 Units</strong><br>
          • Order #1042 Demand: <strong>10 Units</strong> (Deficit: -3 units)<br>
          • Competing Low-Priority Order #1051 also demands 5 units!
        </div>
      </div>
    `,
    log: '[INVENTORY_DEFICIT] SKU-A102 physical stock = 7. Demand across active queue = 15. Conflict flagged.'
  },
  {
    step: 3,
    title: '3. AI Smart Decision Engine Detects Inventory Conflict',
    body: `
      <div class="demo-narrative">
        <p>The autonomous decision engine triggers a multi-order arbitration rule.</p>
        <p>Instead of failing the entire order or halting the fulfillment line, the AI calculates an optimal allocation strategy.</p>
        <div class="demo-highlight-box mt-2" style="border-left-color: var(--accent-cyan);">
          <strong>AI Heuristic Recommendation:</strong><br>
          1. Allocate all 7 available units to Critical Order #1042 immediately.<br>
          2. Reserve 3 remaining units against Inbound PO-802 docking in 45 mins.<br>
          3. Place Standard Tier Order #1051 on hold.
        </div>
      </div>
    `,
    log: '[DECISION_ENGINE] Conflict rule #REC-01 evaluated. Priority-based allocation plan synthesized.'
  },
  {
    step: 4,
    title: '4. Priority Engine Arbitrates Scarce Inventory',
    body: `
      <div class="demo-narrative">
        <p>Order #1042 (Score: 92 - Enterprise SLA) is granted immediate precedence over Order #1051 (Score: 41 - Standard Ground).</p>
        <div class="demo-highlight-box mt-2" style="border-left-color: var(--status-success);">
          ✓ Order #1042: Assigned 7 on-hand units for immediate picking wave.<br>
          ✓ Order #1051: Gracefully linked to scheduled inbound supplier replenishment.
        </div>
      </div>
    `,
    log: '[ARBITRATION_COMMITTED] Scarce inventory committed to Order #1042. Zero SLA penalty incurred.'
  },
  {
    step: 5,
    title: '5. Inventory Balances Successfully Allocated',
    body: `
      <div class="demo-narrative">
        <p>The inventory allocation ledger updates in real-time:</p>
        <p>• SKU-A102 Available: 0 (7 Reserved for Order #1042)</p>
        <p>• Status transition: Order #1042 moves from <em>Inventory Check</em> → <strong>Allocated</strong>.</p>
      </div>
    `,
    log: '[STATE_UPDATE] Order #1042 status -> ALLOCATED. Inventory reservation locked in DB.'
  },
  {
    step: 6,
    title: '6. Lower Priority Order #1051 Placed on Temporary Hold',
    body: `
      <div class="demo-narrative">
        <p>Casual Tech Supplies (Order #1051) has a 5-day ground delivery window.</p>
        <p>System automatically reserves upcoming Inbound PO-802 (+25 units) for Order #1051 without triggering human customer support intervention.</p>
      </div>
    `,
    log: '[DEFERRED_ALLOCATION] Order #1051 mapped to Inbound PO-802. Customer notification suppressed (within SLA).'
  },
  {
    step: 7,
    title: '7. Picker Receives Optimized TSP Route on Handheld',
    body: `
      <div class="demo-narrative">
        <p>Picker <strong>Marcus Vance</strong> is dispatched with an optimized Traveling Salesperson route:</p>
        <div class="demo-highlight-box mt-2" style="border-left-color: var(--accent-cyan);">
          <strong>Optimal Sequence:</strong><br>
          Start Dock → <strong>Rack A2</strong> (7x SKU-A102) → <strong>Rack B3</strong> (2x SKU-C301) → <strong>Rack C1</strong> (1x SKU-D405) → <strong>Packing Station 01</strong><br>
          <em>Estimated Distance: 48m | Saved: 41% transit distance vs un-optimized picking.</em>
        </div>
      </div>
    `,
    log: '[ROUTE_DISPATCH] Shortest path generated for Picker Marcus Vance. Total waypoints = 3.'
  },
  {
    step: 8,
    title: '8. Picker Reports Missing Item in Expected Bin (Exception)',
    body: `
      <div class="demo-narrative">
        <p>Upon arriving at Rack B2 for SKU-C301, the physical shelf bin is unexpectedly empty due to an unrecorded inventory movement.</p>
        <p>Picker presses <strong>"Report Missing Item"</strong> on their handheld console.</p>
      </div>
    `,
    log: '[EXCEPTION_TRIGGER] Incident EX-204 created: SKU-C301 missing in primary Bin B2.'
  },
  {
    step: 9,
    title: '9. AI Diagnostic Engine Searches Alternative Bins',
    body: `
      <div class="demo-narrative">
        <p>The AI Exception Center immediately scans secondary warehouse locations, cross-dock staging, and return quarantine buffers.</p>
        <div class="demo-highlight-box mt-2" style="border-left-color: var(--accent-cyan);">
          <strong>AI Search Diagnostic Result:</strong><br>
          ✓ Found 2 available pristine units located at <strong>Aisle 2 / Rack B3 / Shelf 1</strong> (12 meters away).
        </div>
      </div>
    `,
    log: '[AI_DIAGNOSTIC] Scanned 9 secondary zones. Matching units verified at Location Rack B3.'
  },
  {
    step: 10,
    title: '10. Item Retrieved from Location B3 & Exception Resolved',
    body: `
      <div class="demo-narrative">
        <p>Picker navigates to Bin B3, scans the barcode, and confirms physical item match.</p>
        <p>Exception <strong>EX-204 is marked as Resolved</strong> in under 90 seconds!</p>
      </div>
    `,
    log: '[EXCEPTION_RESOLVED] 2x SKU-C301 picked from Rack B3. Incident EX-204 closed.'
  },
  {
    step: 11,
    title: '11. Pick Completed & Handed Over to Packing Station 01',
    body: `
      <div class="demo-narrative">
        <p>Marcus Vance completes the pick run and delivers the tote to <strong>Packing Station 01</strong>.</p>
        <p>Packer Elena Rostova scans the tote barcode to initiate protective packaging.</p>
      </div>
    `,
    log: '[PICK_COMPLETED] Order #1042 delivered to Packing Station 01. Progress = 100%.'
  },
  {
    step: 12,
    title: '12. 5-Point Quality Check (QC) Passes All Verification Gates',
    body: `
      <div class="demo-narrative">
        <div class="demo-highlight-box mt-2" style="border-left-color: var(--status-success);">
          ✓ 1. Correct product SKU match verified via optical scan<br>
          ✓ 2. Exact item count and weight verified (3.8 kg)<br>
          ✓ 3. Product condition clean; tamper seals intact<br>
          ✓ 4. Anti-static cushioning and void fill applied<br>
          ✓ 5. FedEx 2D barcode scan readable
        </div>
        <p class="mt-2"><strong>QC Gate Status: PASSED → Ready for Dispatch!</strong></p>
      </div>
    `,
    log: '[QC_PASSED] 5/5 verification checklist items verified for Order #1042.'
  },
  {
    step: 13,
    title: '13. Official FedEx Shipping Label Manifested & Order Dispatched',
    body: `
      <div class="demo-narrative">
        <p>Carrier manifest is generated with Tracking Number <strong>FX-9842019482</strong>.</p>
        <p>Package is staged on Bay Dock 02 for FedEx Priority courier pickup.</p>
      </div>
    `,
    log: '[DISPATCH_COMPLETED] Order #1042 transitioned to DISPATCHED. Staged at Dock Bay 02.'
  },
  {
    step: 14,
    title: '14. Autonomous Inventory Balances & DOIR Auto-Recalculated',
    body: `
      <div class="demo-narrative">
        <p>Physical inventory records decrement automatically.</p>
        <p>Predictive Restock engine recalculates Days of Inventory Remaining (DOIR) and adjusts safety stock buffers across the enterprise.</p>
      </div>
    `,
    log: '[INVENTORY_RECALCULATED] SKU-A102 balance decremented. Restock safety buffers synchronized.'
  },
  {
    step: 15,
    title: '15. Operations Analytics & SLA KPIs Updated (Simulation Complete!)',
    body: `
      <div class="demo-narrative" style="text-align: center;">
        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🎉 ⚡ 📦</div>
        <h3>Fulfillment Lifecycle Successfully Simulated!</h3>
        <p style="color: var(--text-secondary); max-width: 500px; margin: 0.5rem auto;">
          SmartStock AI detected the scarcity conflict, prioritized the enterprise SLA, routed the picker, bypassed the missing item bottleneck, passed QC, and dispatched on-time.
        </p>
        <div class="demo-highlight-box mt-3" style="display: inline-block; text-align: left;">
          <strong>End-to-End Metrics:</strong><br>
          • Total Cycle Time: <strong>21.4 minutes</strong> (Target: &lt; 30 min)<br>
          • On-Time SLA: <strong>100%</strong><br>
          • Labor Time Saved: <strong>41%</strong>
        </div>
      </div>
    `,
    log: '[SIMULATION_COMPLETE] 15-step intelligent warehouse simulation executed flawlessly.'
  }
];

function launchDemoScenario() {
  currentDemoStep = 1;
  renderDemoStep();
  openModal('demoScenarioModal');
}

function renderDemoStep() {
  const stepData = demoStepsData[currentDemoStep - 1];
  if (!stepData) return;

  setElemText('demoCurrentStepNum', stepData.step);
  setElemText('demoStepTitle', stepData.title);
  
  const fill = document.getElementById('demoProgressFill');
  if (fill) fill.style.width = `${(stepData.step / 15) * 100}%`;

  const body = document.getElementById('demoStepBody');
  if (body) body.innerHTML = stepData.body;

  const log = document.getElementById('demoConsoleLog');
  if (log) log.textContent = stepData.log;

  // Buttons state
  const prevBtn = document.getElementById('demoPrevStepBtn');
  const nextBtn = document.getElementById('demoNextStepBtn');

  if (prevBtn) prevBtn.disabled = (currentDemoStep === 1);
  if (nextBtn) {
    if (currentDemoStep === 15) {
      nextBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Finish Demo';
      nextBtn.onclick = () => {
        closeModal('demoScenarioModal');
        showToast('Demo Walkthrough Completed!', 'success');
        if (typeof confetti === 'function') {
          confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
        }
      };
    } else {
      nextBtn.innerHTML = 'Next Step <i class="fa-solid fa-arrow-right"></i>';
      nextBtn.onclick = nextDemoStep;
    }
  }

  // Mutate real warehouse state along the demo
  if (currentDemoStep === 4) {
    applyAllocationRecommendation('REC-01');
  } else if (currentDemoStep === 10) {
    resolveExceptionAction('EX-204', 'reroute-b3');
  } else if (currentDemoStep === 12) {
    executeQCPass('#1042');
  } else if (currentDemoStep === 13) {
    dispatchSingleOrder('#1042');
  }
}

function nextDemoStep() {
  if (currentDemoStep < 15) {
    currentDemoStep++;
    renderDemoStep();
  }
}

function prevDemoStep() {
  if (currentDemoStep > 1) {
    currentDemoStep--;
    renderDemoStep();
  }
}

function restartDemoScenario() {
  currentDemoStep = 1;
  renderDemoStep();
}

function toggleDemoAutoPlay() {
  const icon = document.getElementById('demoAutoPlayIcon');
  if (demoAutoPlayInterval) {
    clearInterval(demoAutoPlayInterval);
    demoAutoPlayInterval = null;
    if (icon) icon.className = 'fa-solid fa-play';
    showToast('Auto-Play Paused', 'info');
  } else {
    if (icon) icon.className = 'fa-solid fa-pause';
    showToast('Auto-Play Started (3.5s per step)', 'info');
    demoAutoPlayInterval = setInterval(() => {
      if (currentDemoStep < 15) {
        nextDemoStep();
      } else {
        clearInterval(demoAutoPlayInterval);
        demoAutoPlayInterval = null;
        if (icon) icon.className = 'fa-solid fa-play';
      }
    }, 3500);
  }
}

// ==========================================================================
// 9. CHART.JS ANALYTICS DASHBOARD
// ==========================================================================
let chartsInstances = {};

function initCharts() {
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const textColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)';

  // Destroy previous instances if any
  Object.values(chartsInstances).forEach(c => c && c.destroy());
  chartsInstances = {};

  // Chart 1: Order Velocity (Line Chart)
  const ctx1 = document.getElementById('orderVelocityChart');
  if (ctx1) {
    chartsInstances.velocity = new Chart(ctx1, {
      type: 'line',
      data: {
        labels: ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'],
        datasets: [
          {
            label: 'Orders Inflow (Created)',
            data: [4, 8, 14, 22, 18, 25, 20, 16, 12],
            borderColor: '#00f2fe',
            backgroundColor: 'rgba(0, 242, 254, 0.1)',
            fill: true,
            tension: 0.4
          },
          {
            label: 'Orders Dispatched',
            data: [2, 5, 11, 19, 17, 24, 21, 15, 14],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: textColor } } },
        scales: {
          x: { ticks: { color: textColor }, grid: { color: gridColor } },
          y: { ticks: { color: textColor }, grid: { color: gridColor } }
        }
      }
    });
  }

  // Chart 2: Aisle Bottlenecks (Bar Chart)
  const ctx2 = document.getElementById('aisleBottleneckChart');
  if (ctx2) {
    chartsInstances.bottlenecks = new Chart(ctx2, {
      type: 'bar',
      data: {
        labels: ['Aisle 1 (Ergo)', 'Aisle 2 (Cables)', 'Aisle 3 (Audio)', 'Aisle 4 (Peripherals)', 'Aisle 5 (Displays)'],
        datasets: [{
          label: 'Avg Picking Dwell Time (Minutes)',
          data: [8.2, 9.4, 7.8, 17.2, 11.0],
          backgroundColor: [
            'rgba(0, 242, 254, 0.6)',
            'rgba(0, 242, 254, 0.6)',
            'rgba(0, 242, 254, 0.6)',
            'rgba(245, 158, 11, 0.85)', // Bottleneck Aisle 4 Highlight
            'rgba(0, 242, 254, 0.6)'
          ],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: textColor } } },
        scales: {
          x: { ticks: { color: textColor }, grid: { color: gridColor } },
          y: { ticks: { color: textColor }, grid: { color: gridColor } }
        }
      }
    });
  }

  // Chart 3: Stock Health Distribution (Doughnut)
  const ctx3 = document.getElementById('stockHealthChart');
  if (ctx3) {
    const healthy = WarehouseDB.products.filter(p => p.available > p.reorderLevel).length;
    const lowStock = WarehouseDB.products.filter(p => p.available > 0 && p.available <= p.reorderLevel).length;
    const outStock = WarehouseDB.products.filter(p => p.available === 0).length;

    chartsInstances.health = new Chart(ctx3, {
      type: 'doughnut',
      data: {
        labels: ['Healthy Stock', 'Low Stock (< Reorder)', 'Out of Stock'],
        datasets: [{
          data: [healthy, lowStock, outStock],
          backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
      }
    });
  }

  // Chart 4: Picker Speed vs Station Efficiency (Radar / Bar)
  const ctx4 = document.getElementById('pickerProductivityChart');
  if (ctx4) {
    chartsInstances.picker = new Chart(ctx4, {
      type: 'bar',
      data: {
        labels: ['Marcus V.', 'Aisha P.', 'Carlos M.', 'Liam O.', 'Elena R.'],
        datasets: [{
          label: 'Picks Completed Today',
          data: [48, 56, 42, 39, 62],
          backgroundColor: 'rgba(139, 92, 246, 0.75)',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: textColor } } },
        scales: {
          x: { ticks: { color: textColor }, grid: { color: gridColor } },
          y: { ticks: { color: textColor }, grid: { color: gridColor } }
        }
      }
    });
  }
}

// ==========================================================================
// 10. GLOBAL SEARCH & FILTERING UTILITIES
// ==========================================================================
function initGlobalSearch() {
  const searchInput = document.getElementById('globalSearchInput');
  const dropdown = document.getElementById('searchResultsDropdown');
  if (!searchInput || !dropdown) return;

  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.trim().toLowerCase();
    if (!val) {
      dropdown.classList.remove('show');
      return;
    }

    const matchedOrders = WarehouseDB.orders.filter(o => o.id.toLowerCase().includes(val) || o.customer.toLowerCase().includes(val)).slice(0, 3);
    const matchedProducts = WarehouseDB.products.filter(p => p.sku.toLowerCase().includes(val) || p.name.toLowerCase().includes(val) || p.location.toLowerCase().includes(val)).slice(0, 3);
    const matchedExceptions = WarehouseDB.exceptions.filter(ex => ex.id.toLowerCase().includes(val) || ex.type.toLowerCase().includes(val)).slice(0, 2);

    if (matchedOrders.length === 0 && matchedProducts.length === 0 && matchedExceptions.length === 0) {
      dropdown.innerHTML = `<div style="padding: 1rem; text-align: center; color: var(--text-muted); font-size: 0.8rem;">No matching warehouse assets found.</div>`;
      dropdown.classList.add('show');
      return;
    }

    let html = '';

    if (matchedOrders.length > 0) {
      html += `<div class="search-group-header">Orders (${matchedOrders.length})</div>`;
      matchedOrders.forEach(o => {
        html += `
          <div class="search-result-item" onclick="viewOrderDetails('${o.id}'); document.getElementById('searchResultsDropdown').classList.remove('show');">
            <div>
              <div class="search-res-title">${o.id} — ${o.customer}</div>
              <div class="search-res-sub">${o.priority} Priority • Status: ${o.status}</div>
            </div>
            <span class="score-pill ${o.priority.toLowerCase()}">${o.priorityScore}</span>
          </div>
        `;
      });
    }

    if (matchedProducts.length > 0) {
      html += `<div class="search-group-header">Inventory SKUs (${matchedProducts.length})</div>`;
      matchedProducts.forEach(p => {
        html += `
          <div class="search-result-item" onclick="switchView('inventory'); document.getElementById('searchResultsDropdown').classList.remove('show');">
            <div>
              <div class="search-res-title">${p.sku} — ${p.name}</div>
              <div class="search-res-sub">${p.location} • Avail: ${p.available}</div>
            </div>
            <span style="font-size: 0.75rem; color: var(--accent-cyan); font-weight: 700;">$${p.unitCost.toFixed(2)}</span>
          </div>
        `;
      });
    }

    if (matchedExceptions.length > 0) {
      html += `<div class="search-group-header">Exceptions (${matchedExceptions.length})</div>`;
      matchedExceptions.forEach(ex => {
        html += `
          <div class="search-result-item" onclick="switchView('exceptions'); document.getElementById('searchResultsDropdown').classList.remove('show');">
            <div>
              <div class="search-res-title">${ex.id} — ${ex.type}</div>
              <div class="search-res-sub">Order ${ex.orderId} • ${ex.status}</div>
            </div>
            <span class="status-badge exception">${ex.severity}</span>
          </div>
        `;
      });
    }

    dropdown.innerHTML = html;
    dropdown.classList.add('show');
  });

  // Close search on outside click
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove('show');
    }
  });

  // Shortcut Ctrl + K
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput.focus();
    }
  });
}

// ==========================================================================
// 11. MODAL DIALOGS & ORDER DETAILS
// ==========================================================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('show');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('show');
}

function viewOrderDetails(orderId) {
  const order = WarehouseDB.orders.find(o => o.id === (orderId.startsWith('#') ? orderId : `#${orderId}`));
  if (!order) return;

  setElemText('orderModalTitle', `Order ${order.id} — ${order.customer}`);
  
  const scoreBadge = document.getElementById('orderModalScoreBadge');
  if (scoreBadge) {
    scoreBadge.className = `score-pill ${order.priority.toLowerCase()}`;
    scoreBadge.textContent = `Score: ${order.priorityScore} (${order.priority.toUpperCase()})`;
  }

  const body = document.getElementById('orderDetailsModalBody');
  if (!body) return;

  const itemsHtml = order.items.map(i => `
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.55rem 0.75rem; background: var(--bg-card-hover); border-radius: var(--radius-sm); margin-bottom: 0.35rem;">
      <div>
        <strong style="font-family: var(--font-mono); font-size: 0.825rem;">${i.sku}</strong> — ${i.name}
        <div style="font-size: 0.7rem; color: var(--text-muted);"><i class="fa-solid fa-location-dot"></i> ${i.loc}</div>
      </div>
      <div style="text-align: right;">
        <span style="color: var(--status-success); font-weight: 700;">${i.allocated} / ${i.qty} Allocated</span>
      </div>
    </div>
  `).join('');

  body.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem;">
      <div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">Customer & SLA Tier</div>
        <div style="font-weight: 700;">${order.customer} (${order.tier} Tier)</div>
      </div>
      <div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">Delivery Urgency</div>
        <div style="font-weight: 700; color: var(--status-warning);">${order.urgency}</div>
      </div>
      <div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">Carrier & Tracking</div>
        <div>${order.carrier} • <span style="font-family: var(--font-mono); font-size: 0.75rem;">${order.trackingNumber}</span></div>
      </div>
      <div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">Assigned Picker</div>
        <div style="font-weight: 600;">${order.assignedPicker}</div>
      </div>
    </div>

    <div class="bottleneck-spotlight-box mb-3" style="background: rgba(0, 242, 254, 0.06); border-color: rgba(0, 242, 254, 0.25);">
      <div class="spotlight-title" style="color: var(--accent-cyan);">
        <i class="fa-solid fa-brain"></i> System Allocation Rationale:
      </div>
      <p class="spotlight-desc" style="color: var(--text-primary); margin-top: 0.25rem;">${order.allocationRationale}</p>
    </div>

    <h4 style="font-size: 0.85rem; font-weight: 700; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted);">Ordered Line Items</h4>
    <div style="margin-bottom: 1.25rem;">${itemsHtml}</div>

    <div style="display: flex; gap: 0.65rem; justify-content: flex-end;">
      <button class="btn btn-secondary" onclick="closeModal('orderDetailsModal')">Close</button>
      <button class="btn btn-outline-primary" onclick="viewShippingLabel('${order.id}')"><i class="fa-solid fa-barcode"></i> Shipping Label</button>
      ${order.status === 'Ready to Dispatch' ? `
        <button class="btn btn-success" onclick="dispatchSingleOrder('${order.id}'); closeModal('orderDetailsModal');"><i class="fa-solid fa-truck-fast"></i> Dispatch</button>
      ` : ''}
    </div>
  `;

  openModal('orderDetailsModal');
}

// ==========================================================================
// 12. CREATE NEW ORDER & FORM CALCULATORS
// ==========================================================================
function calculateNewOrderLiveScore() {
  const tier = document.getElementById('newOrderTier')?.value || 'Enterprise';
  const urgency = document.getElementById('newOrderUrgency')?.value || 'Same-Day';

  const { totalScore, priority } = calculatePriorityScore(tier, urgency, 0.5, true);

  const scoreEl = document.getElementById('newOrderCalculatedScore');
  const levelEl = document.getElementById('newOrderCalculatedLevel');

  if (scoreEl && levelEl) {
    scoreEl.textContent = `${totalScore} / 100`;
    scoreEl.className = `score-pill ${priority.toLowerCase()}`;
    levelEl.textContent = `${priority.toUpperCase()} PRIORITY`;
  }
}

function handleCreateNewOrder(e) {
  e.preventDefault();
  const customer = document.getElementById('newOrderCustomer').value;
  const tier = document.getElementById('newOrderTier').value;
  const urgency = document.getElementById('newOrderUrgency').value;
  const payment = document.getElementById('newOrderPayment').value;

  const { totalScore, priority } = calculatePriorityScore(tier, urgency, 0.1, true);
  const newId = `#${Math.floor(1060 + Math.random() * 800)}`;

  const items = [
    { sku: 'SKU-A102', name: 'Wireless Ergonomic Keyboard', qty: 2, allocated: 2, loc: 'Aisle 4 / Rack A2' }
  ];

  WarehouseDB.orders.unshift({
    id: newId,
    customer,
    tier,
    orderDate: getSimTime(),
    urgency,
    priority,
    priorityScore: totalScore,
    items,
    status: 'Created',
    paymentStatus: payment,
    expectedDispatch: urgency === 'Same-Day' ? 'Today 17:00' : 'Tomorrow 12:00',
    assignedPicker: 'Unassigned',
    carrier: urgency === 'Same-Day' ? 'FedEx Priority' : 'UPS Ground',
    trackingNumber: `FX-${Math.floor(100000000 + Math.random() * 900000000)}`,
    packageType: 'Standard Carton 02',
    allocationRationale: `Created with dynamic priority score ${totalScore}. Queued for automated inventory checking.`
  });

  logActivity('success', `New Order ${newId} created for ${customer} with Priority Score ${totalScore} (${priority}).`);
  showToast(`Order ${newId} successfully added to fulfillment queue!`, 'success');

  closeModal('createOrderModal');
  renderAllModules();
  switchView('orders');
}

function addOrderBuilderRow() {
  const container = document.getElementById('orderItemsBuilder');
  if (!container) return;

  const row = document.createElement('div');
  row.className = 'item-builder-row';
  row.innerHTML = `
    <select class="form-select-custom item-sku-select" required onchange="calculateNewOrderLiveScore()">
      <option value="SKU-A102">SKU-A102 - Wireless Keyboard (Avail: 7)</option>
      <option value="SKU-B204">SKU-B204 - Wireless Mouse (Avail: 4)</option>
      <option value="SKU-C301">SKU-C301 - USB-C Hub Fast (Avail: 0 - Out)</option>
      <option value="SKU-D405">SKU-D405 - Laptop Stand Pro (Avail: 42)</option>
      <option value="SKU-E501">SKU-E501 - Bluetooth Speaker (Avail: 26)</option>
    </select>
    <input type="number" class="form-input item-qty-input" min="1" max="100" value="1" required onchange="calculateNewOrderLiveScore()">
    <button type="button" class="btn btn-xs btn-outline-danger" onclick="removeOrderBuilderRow(this)"><i class="fa-solid fa-trash"></i></button>
  `;
  container.appendChild(row);
}

function removeOrderBuilderRow(btn) {
  const row = btn.closest('.item-builder-row');
  if (row) row.remove();
  calculateNewOrderLiveScore();
}

function handleCreateException(e) {
  e.preventDefault();
  const type = document.getElementById('exTypeSelect').value;
  const orderInput = document.getElementById('exOrderInput').value || '#1042';
  const locInput = document.getElementById('exLocationInput').value || 'Aisle 4 / Rack B2';
  const desc = document.getElementById('exDescription').value;

  const newExId = `EX-${Math.floor(210 + Math.random() * 700)}`;
  WarehouseDB.exceptions.unshift({
    id: newExId,
    orderId: orderInput,
    sku: 'SKU-LOG',
    type,
    severity: 'High',
    status: 'Awaiting Resolution',
    timestamp: getSimTime(),
    problem: desc,
    impact: `Operational delay reported at ${locInput}.`,
    analysis: 'System automated log diagnostic completed. Alternative stock / reroute available.',
    recommendation: 'Verify physical stock and apply compensatory pick route.',
    actionType: 'generic'
  });

  logActivity('danger', `Incident ${newExId} (${type}) logged for ${orderInput} at ${locInput}.`);
  showToast(`Incident ${newExId} successfully logged! AI diagnostic initiated.`, 'danger');

  closeModal('createExceptionModal');
  renderAllModules();
  switchView('exceptions');
}

// Quick Restock SKU
function quickRestockSKU(sku) {
  const prod = WarehouseDB.products.find(p => p.sku === sku);
  if (!prod) return;

  const orderQty = (prod.dailyDemand * 7) + prod.reorderLevel;
  prod.incoming += orderQty;

  logActivity('info', `Purchase Order PO-${Math.floor(800 + Math.random() * 200)} created: +${orderQty} units of ${sku}.`);
  showToast(`Restock PO for ${orderQty} units of ${sku} submitted!`, 'success');

  renderAllModules();
}

function generatePurchaseOrder(sku, qty) {
  quickRestockSKU(sku);
}

// ==========================================================================
// 13. LIVE CLOCK, SIMULATION GENERATOR & AUDIT TICKER
// ==========================================================================
function initLiveClockAndSimulation() {
  updateClock();
  setInterval(updateClock, 1000);

  // Background random simulation ticker
  WarehouseDB.simTimer = setInterval(() => {
    if (!WarehouseDB.simRunning) return;
    simulateRandomWarehouseEvent();
  }, 14000);

  const playPauseBtn = document.getElementById('simPlayPauseBtn');
  const playIcon = document.getElementById('simPlayIcon');
  if (playPauseBtn && playIcon) {
    playPauseBtn.addEventListener('click', () => {
      WarehouseDB.simRunning = !WarehouseDB.simRunning;
      if (WarehouseDB.simRunning) {
        playIcon.className = 'fa-solid fa-pause';
        showToast('Live Warehouse Simulation Resumed', 'info');
      } else {
        playIcon.className = 'fa-solid fa-play';
        showToast('Live Warehouse Simulation Paused', 'warning');
      }
    });
  }
}

function updateClock() {
  const clock = document.getElementById('simLiveClock');
  if (clock) {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
}

function getSimTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function simulateRandomWarehouseEvent() {
  const randomEvents = [
    { icon: 'success', text: `Order #1043 packed at Station 01 and marked ready for QC.` },
    { icon: 'info', text: `Picker Aisha Patel completed pick route in Aisle 2 in 4.2 mins.` },
    { icon: 'purple', text: `FedEx Ground vehicle arrived at Dock Bay 04.` },
    { icon: 'warning', text: `SKU-F602 stock dropped to 5 units (approaching safety threshold).` },
    { icon: 'success', text: `Order #1044 passed 5-Point Quality Gate.` }
  ];

  const ev = randomEvents[Math.floor(Math.random() * randomEvents.length)];
  logActivity(ev.icon, ev.text);
}

function logActivity(icon, text) {
  WarehouseDB.activityStream.unshift({
    time: getSimTime(),
    icon,
    text
  });
  if (WarehouseDB.activityStream.length > 25) WarehouseDB.activityStream.pop();
  renderActivityFeed();
}

// Toast Notifications
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;

  const iconClass = type === 'success' ? 'fa-circle-check text-success' :
                    type === 'danger' ? 'fa-circle-xmark text-danger' :
                    type === 'warning' ? 'fa-triangle-exclamation text-warning' : 'fa-info-circle text-cyan';

  toast.innerHTML = `
    <i class="fa-solid ${iconClass}" style="font-size: 1.1rem;"></i>
    <div style="flex: 1; font-size: 0.825rem; font-weight: 500;">${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

function markNotificationRead(id) {
  const notif = WarehouseDB.notifications.find(n => n.id === id);
  if (notif) notif.unread = false;
  renderNotifications();
}

// ==========================================================================
// 14. BIND EVENT LISTENERS & FILTER HOOKS
// ==========================================================================
function bindEventHandlers() {
  // Quick New Order Buttons
  document.getElementById('quickNewOrderBtn')?.addEventListener('click', () => openModal('createOrderModal'));
  document.getElementById('openCreateOrderModalBtn')?.addEventListener('click', () => openModal('createOrderModal'));
  document.getElementById('openCreateExceptionModalBtn')?.addEventListener('click', () => openModal('createExceptionModal'));
  document.getElementById('launchDemoBtn')?.addEventListener('click', launchDemoScenario);

  // Orders Table Filter Hooks
  document.getElementById('orderSearchInput')?.addEventListener('input', renderOrdersTable);
  document.getElementById('orderPriorityFilter')?.addEventListener('change', renderOrdersTable);
  document.getElementById('orderStatusFilter')?.addEventListener('change', renderOrdersTable);
  document.getElementById('orderSortFilter')?.addEventListener('change', renderOrdersTable);

  // Inventory Filter Hooks
  document.getElementById('inventorySearchInput')?.addEventListener('input', renderInventoryTable);
  document.getElementById('inventoryCategoryFilter')?.addEventListener('change', renderInventoryTable);
  document.getElementById('inventoryStatusFilter')?.addEventListener('change', renderInventoryTable);

  // Top Action Buttons
  document.getElementById('autoAllocateAllBtn')?.addEventListener('click', () => {
    showToast('Auto-Allocated 16 orders across active inventory pools', 'success');
    renderAllModules();
  });

  document.getElementById('dispatchAllReadyBtn')?.addEventListener('click', dispatchAllReadyOrders);
  document.getElementById('autoGenerateAllPOsBtn')?.addEventListener('click', () => {
    showToast('Generated 4 Purchase Orders for Low Stock & Out-of-Stock SKUs', 'success');
    renderAllModules();
  });

  document.getElementById('refreshMetricsBtn')?.addEventListener('click', () => {
    showToast('Warehouse operational metrics re-synchronized with IoT sensors', 'success');
    renderAllModules();
  });

  // Pick Map Order Change
  document.getElementById('pickOrderSelect')?.addEventListener('change', (e) => {
    updatePickingMapRoute(e.target.value);
  });

  // Complete pick button in picking console
  document.getElementById('completePickAndSendPackingBtn')?.addEventListener('click', () => {
    showToast('Pick completed for Order #1042! Tote sent to Packing Station 01.', 'success');
    switchView('packing');
  });

  // Missing item button
  document.getElementById('reportMissingPickItemBtn')?.addEventListener('click', () => {
    openModal('createExceptionModal');
  });

  // Notification clear buttons
  document.getElementById('markAllNotifsRead')?.addEventListener('click', () => {
    WarehouseDB.notifications.forEach(n => n.unread = false);
    renderNotifications();
    showToast('All notifications marked as read', 'info');
  });

  document.getElementById('clearAllNotifs')?.addEventListener('click', () => {
    WarehouseDB.notifications = [];
    renderNotifications();
    showToast('Notification drawer cleared', 'info');
  });

  // QC Checklist live update check
  ['qcCheck1', 'qcCheck2', 'qcCheck3', 'qcCheck4', 'qcCheck5'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', updateQCChecklistState);
  });
}

function updateQCChecklistState() {
  const checks = ['qcCheck1', 'qcCheck2', 'qcCheck3', 'qcCheck4', 'qcCheck5'].map(id => document.getElementById(id)?.checked);
  const allPassed = checks.every(c => c === true);

  const badge = document.getElementById('qcBadgeLarge');
  const summary = document.getElementById('qcSummaryText');

  if (allPassed) {
    if (badge) {
      badge.className = 'qc-badge-large pass';
      badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> <span>QC READY TO PASS</span>';
    }
    if (summary) summary.textContent = 'All 5 safety and compliance checks satisfied. Order #1042 is authorized for carrier manifest and immediate dispatch.';
  } else {
    if (badge) {
      badge.className = 'qc-badge-large fail';
      badge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> <span>QC CHECK FAILED</span>';
    }
    if (summary) summary.textContent = 'One or more verification criteria failed. Resolve item discrepancies or log exception before dispatch.';
  }
}

// Helpers
function setElemText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function filterOrdersByPriority(priority) {
  switchView('orders');
  const filter = document.getElementById('orderPriorityFilter');
  if (filter) {
    filter.value = priority;
    renderOrdersTable();
  }
}

function filterOrdersByStatus(status) {
  switchView('orders');
  const filter = document.getElementById('orderStatusFilter');
  if (filter) {
    filter.value = status;
    renderOrdersTable();
  }
}

function filterInventoryByStatus(status) {
  switchView('inventory');
  const filter = document.getElementById('inventoryStatusFilter');
  if (filter) {
    filter.value = status;
    renderInventoryTable();
  }
}

function rebalancePicker(pickerId) {
  showToast(`Picker ${pickerId} rebalanced to reduce Aisle 4 transit congestion`, 'success');
  renderAllModules();
}

function assignOrderToStation(stationId, orderId) {
  showToast(`Order ${orderId} assigned to Packing Station ${stationId}`, 'success');
}

function resolveStationDelay(stationId) {
  const st = WarehouseDB.packingStations.find(s => s.id === stationId);
  if (st) {
    st.status = 'Active';
    st.delayReason = null;
  }
  showToast(`Materials replenished for Packing Station ${stationId}! Resuming packing.`, 'success');
  renderAllModules();
}

function confirmAllocation(orderId, sku, qty) {
  const order = WarehouseDB.orders.find(o => o.id === orderId);
  if (order) {
    const item = order.items.find(i => i.sku === sku);
    if (item) item.allocated = qty;
    showToast(`Committed allocation of ${qty} units of ${sku} to ${orderId}`, 'success');
    logActivity('success', `Allocation Confirmed: ${qty} units of ${sku} committed to ${orderId}.`);
    renderAllModules();
  }
}


function openQCInspectionModal(orderId) {
  switchView('packing');
  showToast(`Loaded QC Inspection workstation for Order ${orderId}`, 'info');
  window.scrollTo({ top: 400, behavior: 'smooth' });
}

