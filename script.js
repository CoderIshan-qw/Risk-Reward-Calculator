function cal() {
    const risk = Number(document.getElementById("Risk").value);
    const reward = Number(document.getElementById("Reward").value);
    const fees = Number(document.getElementById("Fees").value);

    // Don't calculate if inputs are empty
    if (!risk || !reward) {
        document.getElementById("result").innerHTML = "Enter your values";
        return;
    }

    const net_loss = risk + fees;
    const net_profit = reward - fees;

    if (net_loss <= 0) {
        document.getElementById("result").innerHTML = "Invalid values";
        return;
    }

    const rr = net_profit / net_loss;

    document.getElementById("result").innerHTML =
        `1:${parseFloat(rr.toFixed(2))}`;
}