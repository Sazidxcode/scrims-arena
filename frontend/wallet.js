/* =====================================
        CURRENT USER

        FUTURE:
        Backend authentication se ayega
===================================== */

const currentUserId = "USER-001";


/* =====================================
        WALLET DATA

        FUTURE DATABASE:

        userId
        addedBalance
        winningsBalance
===================================== */

let walletData = {

    userId: currentUserId,

    addedBalance: 200,

    winningsBalance: 50

};


/* =====================================
        TRANSACTION DATA

        FUTURE:
        Database/API se ayega.
===================================== */

let transactions = [

    {
        id: "TXN-001",

        userId: "USER-001",

        type: "added",

        title: "BALANCE ADDED",

        description:
            "Added balance to wallet",

        amount: 200,

        date:
            "Today, 03:10 PM"

    },


    {
        id: "TXN-002",

        userId: "USER-001",

        type: "entry",

        title: "MATCH ENTRY",

        description:
            "BR SQUAD SURVIVAL",

        amount: -20,

        date:
            "Today, 04:00 PM"

    },


    {
        id: "TXN-003",

        userId: "USER-001",

        type: "winning",

        title: "MATCH WINNING",

        description:
            "SQUAD SURVIVAL • Rank #1",

        amount: 130,

        date:
            "Today, 04:25 PM"

    },


    {
        id: "TXN-004",

        userId: "USER-001",

        type: "entry",

        title: "MATCH ENTRY",

        description:
            "CLASH SQUAD PRO",

        amount: -10,

        date:
            "Today, 05:00 PM"

    },


    {
        id: "TXN-005",

        userId: "USER-001",

        type: "winning",

        title: "MATCH WINNING",

        description:
            "BR BOOYAH REWARD",

        amount: 50,

        date:
            "Yesterday, 08:30 PM"

    },


    {
        id: "TXN-006",

        userId: "USER-001",

        type: "withdraw",

        title: "WITHDRAWAL",

        description:
            "UPI Withdrawal",

        amount: -100,

        date:
            "Yesterday, 07:15 PM"

    }

];


/* =====================================
        ACTIVE FILTER
===================================== */

let activeFilter = "all";


/* =====================================
        TRANSACTION ICON
===================================== */

function getTransactionIcon(type){


    const icons = {

        added:

            "ri-add-circle-line",


        entry:

            "ri-gamepad-line",


        winning:

            "ri-trophy-line",


        withdraw:

            "ri-bank-card-line"

    };


    return icons[type];

}


/* =====================================
        UPDATE WALLET UI
===================================== */

function updateWalletUI(){


    const totalBalance =

        walletData.addedBalance
        +
        walletData.winningsBalance;


    document.getElementById(
        "addedBalance"
    ).textContent =

        `₹${walletData.addedBalance}`;


    document.getElementById(
        "winningBalance"
    ).textContent =

        `₹${walletData.winningsBalance}`;


    document.getElementById(
        "totalBalance"
    ).textContent =

        `₹${totalBalance}`;


    document.getElementById(
        "navBalance"
    ).textContent =

        walletData.addedBalance;


    document.getElementById(
        "modalWinningBalance"
    ).textContent =

        `₹${walletData.winningsBalance}`;

}


/* =====================================
        GET USER TRANSACTIONS
===================================== */

function getUserTransactions(){


    let userTransactions =

        transactions.filter(

            transaction =>

                transaction.userId
                ===
                currentUserId

        );


    if(

        activeFilter
        !==
        "all"

    ){

        userTransactions =

            userTransactions.filter(

                transaction =>

                    transaction.type
                    ===
                    activeFilter

            );

    }


    return userTransactions;

}


/* =====================================
        RENDER TRANSACTIONS
===================================== */

function renderTransactions(){


    const container =

        document.getElementById(
            "transactionList"
        );


    const emptyState =

        document.getElementById(
            "emptyTransaction"
        );


    const userTransactions =

        getUserTransactions();


    container.innerHTML = "";


    /* EMPTY */

    if(

        userTransactions.length
        ===
        0

    ){


        emptyState.style.display =

            "flex";


        return;

    }


    emptyState.style.display =

        "none";


    /* CREATE CARDS */

    userTransactions.forEach(

        transaction => {


            let amountClass =

                "amount-positive";


            let amountPrefix =

                "+";


            /* ENTRY */

            if(

                transaction.type
                ===
                "entry"

            ){

                amountClass =

                    "amount-negative";


                amountPrefix =

                    "-";

            }


            /* WITHDRAW */

            if(

                transaction.type
                ===
                "withdraw"

            ){

                amountClass =

                    "amount-negative";


                amountPrefix =

                    "-";

            }


            /* ADDED */

            if(

                transaction.type
                ===
                "added"

            ){

                amountClass =

                    "amount-yellow";


                amountPrefix =

                    "+";

            }


            const amount =

                Math.abs(
                    transaction.amount
                );


            const transactionHTML = `


                <article
                    class="
                        transaction-card
                        ${transaction.type}
                    "
                >


                    <!-- ICON -->

                    <div
                        class="
                            transaction-icon
                        "
                    >

                        <i
                            class="
                                ${getTransactionIcon(
                                    transaction.type
                                )}
                            "
                        ></i>

                    </div>



                    <!-- INFO -->

                    <div
                        class="
                            transaction-info
                        "
                    >

                        <h3>

                            ${transaction.title}

                        </h3>


                        <p>

                            ${transaction.description}

                        </p>


                        <small>

                            ${transaction.date}

                        </small>


                    </div>



                    <!-- AMOUNT -->

                    <div
                        class="
                            transaction-amount
                        "
                    >


                        <strong
                            class="
                                ${amountClass}
                            "
                        >

                            ${amountPrefix}
                            ₹${amount}

                        </strong>


                        <span>

                            SUCCESS

                        </span>


                    </div>


                </article>


            `;


            container.insertAdjacentHTML(

                "beforeend",

                transactionHTML

            );


        }

    );

}


/* =====================================
        FILTER SYSTEM
===================================== */

const filterButtons =

    document.querySelectorAll(
        ".filter-option"
    );


filterButtons.forEach(

    button => {


        button.addEventListener(

            "click",

            function(){


                filterButtons.forEach(

                    item =>

                        item.classList.remove(
                            "active"
                        )

                );


                this.classList.add(
                    "active"
                );


                activeFilter =

                    this.dataset.filter;


                renderTransactions();


            }

        );


    }

);


/* =====================================
        WITHDRAW MODAL
===================================== */

const withdrawBtn =

    document.getElementById(
        "withdrawBtn"
    );


const withdrawModal =

    document.getElementById(
        "withdrawModal"
    );


const closeWithdrawModal =

    document.getElementById(
        "closeWithdrawModal"
    );


withdrawBtn.addEventListener(

    "click",

    function(){


        if(

            walletData.winningsBalance
            <=
            0

        ){

            alert(
                "You have no withdrawable winnings."
            );

            return;

        }


        withdrawModal.classList.add(
            "active"
        );


    }

);


closeWithdrawModal.addEventListener(

    "click",

    function(){


        withdrawModal.classList.remove(
            "active"
        );


    }

);


/* CLOSE WHEN BACKGROUND CLICKED */

withdrawModal.addEventListener(

    "click",

    function(event){


        if(

            event.target
            ===
            withdrawModal

        ){

            withdrawModal.classList.remove(
                "active"
            );

        }


    }

);


/* =====================================
        CONFIRM WITHDRAW

        DEMO SYSTEM ONLY
===================================== */

const confirmWithdraw =

    document.getElementById(
        "confirmWithdraw"
    );


confirmWithdraw.addEventListener(

    "click",

    function(){


        const input =

            document.getElementById(
                "withdrawAmount"
            );


        const amount =

            Number(
                input.value
            );


        /* VALIDATION */

        if(

            !amount
            ||
            amount
            <=
            0

        ){

            alert(
                "Enter a valid amount."
            );

            return;

        }


        if(

            amount
            >
            walletData.winningsBalance

        ){

            alert(
                "Insufficient withdrawable balance."
            );

            return;

        }


        /* REMOVE WINNING */

        walletData.winningsBalance

            -=

            amount;


        /* CREATE TRANSACTION */

        const newTransaction = {


            id:

                `TXN-${Date.now()}`,


            userId:

                currentUserId,


            type:

                "withdraw",


            title:

                "WITHDRAWAL REQUEST",


            description:

                "UPI Withdrawal Processing",


            amount:

                -amount,


            date:

                "Just now"

        };


        /* ADD TO TOP */

        transactions.unshift(

            newTransaction

        );


        /* UPDATE UI */

        updateWalletUI();

        renderTransactions();


        /* CLOSE MODAL */

        withdrawModal.classList.remove(
            "active"
        );


        input.value = "";


        alert(
            "Withdrawal request created successfully."
        );


    }

);


/* =====================================
        INITIAL LOAD
===================================== */

updateWalletUI();

renderTransactions();