
// RAJ AUTOMOTIVE FINANCE
// Car Loan Calculator

const loanForm = document.getElementById("loanForm");
const results = document.getElementById("results");
const errorMessage = document.getElementById("errorMessage");

// Format numbers into Malaysian Ringgit
function formatRM(amount) {
    return "RM " + amount.toLocaleString("en-MY", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Calculate car loan
loanForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get user inputs
    const carPrice = Number(document.getElementById("carPrice").value);
    const downPayment = Number(document.getElementById("downPayment").value);
    const interestRate = Number(document.getElementById("interestRate").value);
    const loanPeriod = Number(document.getElementById("loanPeriod").value);

    // Validate inputs
    if (
        !Number.isFinite(carPrice) ||
        !Number.isFinite(downPayment) ||
        !Number.isFinite(interestRate) ||
        !Number.isFinite(loanPeriod) ||
        carPrice <= 0 ||
        downPayment < 0 ||
        downPayment >= carPrice ||
        interestRate < 0 ||
        interestRate > 100 ||
        loanPeriod < 1 ||
        loanPeriod > 9
    ) {
        errorMessage.textContent =
            "Please enter valid loan details. Down payment must be less than car price.";
        results.hidden = true;
        return;
    }

    errorMessage.textContent = "";

    // Calculate loan amount
    const loanAmount = carPrice - downPayment;

    // Calculate total flat-rate interest
    const totalInterest =
        loanAmount * (interestRate / 100) * loanPeriod;

    // Calculate total repayment
    const totalRepayment = loanAmount + totalInterest;

    // Calculate monthly instalment
    const totalMonths = loanPeriod * 12;
    const monthlyPayment = totalRepayment / totalMonths;

    // Display results
    document.getElementById("monthlyPayment").textContent =
        formatRM(monthlyPayment);

    document.getElementById("resultCarPrice").textContent =
        formatRM(carPrice);

    document.getElementById("resultDownPayment").textContent =
        formatRM(downPayment);

    document.getElementById("resultLoanAmount").textContent =
        formatRM(loanAmount);

    document.getElementById("resultInterest").textContent =
        formatRM(totalInterest);

    document.getElementById("resultTotal").textContent =
        formatRM(totalRepayment);

    document.getElementById("resultDuration").textContent =
        loanPeriod + (loanPeriod === 1 ? " Year" : " Years");

    // Update repayment breakdown chart
    const principalPercentage =
        (loanAmount / totalRepayment) * 100;

    const interestPercentage =
        (totalInterest / totalRepayment) * 100;

    document.getElementById("principalBar").style.width =
        principalPercentage + "%";

    document.getElementById("interestBar").style.width =
        interestPercentage + "%";

    // Show results
    results.hidden = false;

    // Scroll to results
    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

// Reset calculator
loanForm.addEventListener("reset", function() {

    errorMessage.textContent = "";

    results.hidden = true;

});
