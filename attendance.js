const employees = [
      { name: "Amit", id: "E101", salary: 50000, onLeave: false, attendanceDays: 22 },
      { name: "Neha", id: "E102", salary: 60000, onLeave: true, attendanceDays: 0 },
      { name: "Raj", id: "E103", salary: 45000, onLeave: false, attendanceDays: 20 },
      { name: "Sara", id: "E104", salary: 70000, onLeave: false, attendanceDays: 25 }
    ];

    const bonuses = [5000, 3000, 4000, 6000];
    const payrollBudgetLimit = 200000;
    let totalPayroll = 0;
    let report = '';

    // 1. for loop to process attendance
    for (let i = 0; i < employees.length; i++) {
      const emp = employees[i];

      // 6. continue to skip employees on leave
      if (emp.onLeave) {
        report += `🚫 ${emp.name} is on leave. Skipping payroll processing.\n\n`;
        continue;
      }

      report += `👤 Employee ${i + 1}:\n`;

      // 4. for...in loop to print employee details
      for (let key in emp) {
        report += `   ${key}: ${emp[key]}\n`;
      }

      // 2. while loop to count working hours
      let hours = 0;
      let day = 0;
      while (day < emp.attendanceDays) {
        hours += 8; // assuming 8 hours per day
        day++;
      }
      report += `   ⏱️ Total Working Hours: ${hours}\n`;

      // 3. do...while loop to ensure salary is calculated
      let salaryProcessed = false;
      let netSalary = 0;
      do {
        netSalary = emp.salary;
        salaryProcessed = true;
        report += `   💰 Base Salary: ₹${netSalary}\n`;
      } while (!salaryProcessed);

      // 5. for...of loop to apply bonuses
      report += `   🎁 Bonuses:\n`;
      for (let bonus of [bonuses[i]]) {
        netSalary += bonus;
        report += `     + ₹${bonus}\n`;
      }

      totalPayroll += netSalary;

      // 7. break if payroll budget exceeded
      if (totalPayroll > payrollBudgetLimit) {
        report += `⚠️ Payroll budget ₹${payrollBudgetLimit} exceeded. Stopping processing.\n`;
        break;
      }

      report += `   🧾 Net Salary: ₹${netSalary}\n\n`;
    }

    report += `💼 Total Payroll Processed: ₹${totalPayroll}`;
    document.getElementById('report').innerText = report;