const QUESTIONS = [
  {
    id: "ch20_q1",
    text: "What is the main purpose of a budget in an organization?",
    choices: [
      "To record actual results after they occur",
      "To plan future business actions and express them as formal financial plans",
      "To calculate the company’s tax payments",
      "To replace financial statements"
    ],
    correctIndex: 1,
    explanation: "Budgeting is the process of planning future business actions and expressing them as formal plans, usually in dollars."
  },

  {
    id: "ch20_q2",
    text: "Which of the following is a key benefit of budgeting?",
    choices: [
      "It eliminates all uncertainty in business operations",
      "It guarantees profits",
      "It helps management focus on future opportunities and threats",
      "It replaces the need for performance evaluation"
    ],
    correctIndex: 2,
    explanation: "Budgets help managers plan ahead by focusing on future opportunities and threats, improving coordination and control."
  },

  {
    id: "ch20_q3",
    text: "Which situation is a potential NEGATIVE effect of budgeting on human behavior?",
    choices: [
      "Employees participate in preparing the budget",
      "Managers set challenging but attainable goals",
      "Employees understate sales and overstate expenses to create budgetary slack",
      "Budgets are used to evaluate performance and provide feedback"
    ],
    correctIndex: 2,
    explanation: "Budgetary slack occurs when employees pad budgets to make targets easier to meet, which is a negative behavioral outcome."
  },

  {
    id: "ch20_q4",
    text: "A rolling (continuous) budget is best described as:",
    choices: [
      "A budget that is prepared only once per year",
      "A budget that is prepared for one month and never updated",
      "A budget that is continually updated by adding a new time period as the most recent one expires",
      "A budget that includes only fixed costs"
    ],
    correctIndex: 2,
    explanation: "A rolling budget always maintains a full future year by adding a new month or quarter as the current one ends."
  },

  {
    id: "ch20_q5",
    text: "Which budget is normally prepared FIRST in the master budget for a manufacturing company?",
    choices: [
      "Production budget",
      "Sales budget",
      "Direct materials budget",
      "Cash budget"
    ],
    correctIndex: 1,
    explanation: "The sales budget is always prepared first because expected sales drive all other operating budgets."
  },

  {
    id: "ch20_q6",
    text: "Which statement about the production budget is TRUE?",
    choices: [
      "It is expressed only in dollars, not units",
      "It shows how many units must be produced to meet sales and inventory needs",
      "It includes only direct labor costs",
      "It is prepared after the cash budget"
    ],
    correctIndex: 1,
    explanation: "The production budget is expressed in units and shows the number of units required to satisfy sales and inventory needs."
  },

  {
    id: "ch20_q7",
    text: "A company expects to sell 5,000 units next month. It wants ending finished goods inventory of 1,000 units and has 800 units in beginning inventory. How many units should it plan to produce?",
    choices: [
      "4,000 units",
      "4,800 units",
      "5,200 units",
      "6,000 units"
    ],
    correctIndex: 2,
    explanation: "Required production = 5,000 + 1,000 - 800 = 5,200 units."
  },

  {
    id: "ch20_q8",
    text: "The direct materials budget is based primarily on:",
    choices: [
      "The sales budget and sales commissions",
      "The production budget and inventory policy for materials",
      "The budgeted income statement",
      "The balance sheet from last year"
    ],
    correctIndex: 1,
    explanation: "Material needs come directly from the units to be produced and desired materials inventory levels."
  },

  {
    id: "ch20_q9",
    text: "Which best describes the direct labor budget?",
    choices: [
      "It shows the budgeted costs of all factory overhead items",
      "It shows the budgeted number of labor hours and cost needed to meet production",
      "It shows the cost of all materials purchased",
      "It shows only fixed labor costs"
    ],
    correctIndex: 1,
    explanation: "The direct labor budget estimates labor hours required and the associated wage cost."
  },

  {
    id: "ch20_q10",
    text: "A company’s variable factory overhead is $2.50 per unit and fixed factory overhead is $1,500 per month. If the company plans to produce 3,000 units, what is the total factory overhead budget?",
    choices: [
      "$4,500",
      "$7,500",
      "$9,000",
      "$10,500"
    ],
    correctIndex: 2,
    explanation: "Variable OH = 3,000 × 2.50 = 7,500; Total OH = 7,500 + 1,500 = 9,000."
  },

  {
    id: "ch20_q11",
    text: "The product cost per unit from DM, DL, and OH budgets is mainly used for:",
    choices: [
      "Preparing the cash budget only",
      "Preparing the cost of goods sold budget and income statement",
      "Preparing the capital expenditures budget",
      "Computing revenue per employee"
    ],
    correctIndex: 1,
    explanation: "Product cost per unit flows into COGS and contributes to the budgeted income statement."
  },

  {
    id: "ch20_q12",
    text: "Sales commissions are 10% of sales and salary is $2,000 per month. For $60,000 of sales, what is total selling expense?",
    choices: [
      "$2,000",
      "$6,000",
      "$8,000",
      "$10,000"
    ],
    correctIndex: 2,
    explanation: "Sales commissions = 6,000; plus 2,000 salary = 8,000."
  },

  {
    id: "ch20_q13",
    text: "General and administrative salaries are $4,500 per month. What is the budgeted amount for a quarter?",
    choices: [
      "$4,500",
      "$9,000",
      "$13,500",
      "$18,000"
    ],
    correctIndex: 2,
    explanation: "4,500 × 3 = 13,500."
  },

  {
    id: "ch20_q14",
    text: "Which describes the structure of a cash budget?",
    choices: [
      "Beginning cash + cash payments − cash receipts = ending cash",
      "Beginning cash + cash receipts − cash payments ± financing = ending cash",
      "Cash receipts × cash payments = ending cash",
      "Beginning cash − cash receipts + cash payments = ending cash"
    ],
    correctIndex: 1,
    explanation: "Financing adjustments (borrowing/repayment) complete the cash budget."
  },

  {
    id: "ch20_q15",
    text: "Sales are 40% cash and 60% credit (collected next month). Sales: March = 100,000; April = 120,000. What are April cash receipts?",
    choices: [
      "$40,000",
      "$60,000",
      "$88,000",
      "$108,000"
    ],
    correctIndex: 3,
    explanation: "April cash receipts = 48,000 (40% of April) + 60,000 (60% of March) = 108,000."
  },

  {
    id: "ch20_q16",
    text: "The budgeted income statement is prepared using:",
    choices: [
      "Only the cash budget",
      "Only capital expenditures",
      "Operating budgets such as sales, production, COGS, and expenses",
      "Last year’s financial statements only"
    ],
    correctIndex: 2,
    explanation: "The budgeted income statement summarizes all operating budgets."
  },

  {
    id: "ch20_q17",
    text: "The budgeted balance sheet primarily uses:",
    choices: [
      "Budgeted ending balances from budgets and the beginning balance sheet",
      "Only the sales budget",
      "Only the direct labor budget",
      "Only revenue per employee"
    ],
    correctIndex: 0,
    explanation: "The balance sheet updates prior balances using current budget activity."
  },

  {
    id: "ch20_q18",
    text: "Service companies emphasize which budget area most heavily?",
    choices: [
      "Direct materials",
      "Direct labor and employee scheduling",
      "Factory overhead depreciation",
      "Cost of goods sold"
    ],
    correctIndex: 1,
    explanation: "Labor is the primary cost driver for service businesses."
  },

  {
    id: "ch20_q19",
    text: "For a merchandising company, which budget replaces the production budget?",
    choices: [
      "Direct labor budget",
      "Merchandise purchases budget",
      "Capital expenditures budget",
      "Factory overhead budget"
    ],
    correctIndex: 1,
    explanation: "Merchandisers purchase goods instead of producing them."
  },

  {
    id: "ch20_q20",
    text: "A merchandiser expects sales of 2,000 units. Desired ending inventory = 90% of next month’s sales = 1,980 units. Beginning inventory = 1,600 units. Required purchases?",
    choices: [
      "1,800 units",
      "2,000 units",
      "2,380 units",
      "2,600 units"
    ],
    correctIndex: 2,
    explanation: "Needed = 2,000 + 1,980 = 3,980; minus 1,600 = 2,380 units."
  }
];
