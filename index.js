const dateInput = document.getElementById('dateInput');
    const output = document.getElementById('output');
if (!dateInput) {
    console.error("Error: Could not find the input element. Check your ID!");
} else {
    console.log("Success: Element found, attaching listener.");
    dateInput.addEventListener('input', function() {
        console.log("Value changed to: ", this.value);
    });
}
    dateInput.addEventListener('change', function() {
      if (!this.value) return;
        console.log("Running")
      // Fix for the "one day off" issue:
      // We split the string and create the date manually
      const [year, month, day] = this.value.split('-').map(Number);
      const d = new Date(year, month - 1, day);

      // 1. Get the Suffix (st, nd, rd, th)
      const getSuffix = (n) => {
        if (n > 3 && n < 21) return 'th';
        switch (n % 10) {
          case 1: return "st";
          case 2: return "nd";
          case 3: return "rd";
          default: return "th";
        }
      };

      // 2. Get Weekday and Month names
      const weekday = d.toLocaleDateString('en-GB', { weekday: 'short' });
      const monthName = d.toLocaleDateString('en-GB', { month: 'short' });

      // 3. Assemble: Sun, 17th Sep 2020
      const formatted = `${weekday}, ${day}${getSuffix(day)} ${monthName} ${year}`;
      console.log(formatted)
      output.innerText = formatted;
    });