/* =====================================
        CURRENT LOGGED-IN USER

        FUTURE BACKEND:
        This value will come from
        authentication/session.
===================================== */

const currentUserId = "USER-001";


/* =====================================
        ALL MATCHES DATA

        FUTURE:
        This will come from API.
===================================== */

const matchesData = [

    {
        id: "BR-001",
        title: "SQUAD SURVIVAL",
        mode: "Battle Royale • Squad",
        type: "BR",
        time: "16:00",
        duration: 20,
        entry: 20,
        map: "Bermuda",
        suspended: false
    },

    {
        id: "BR-002",
        title: "BR RANK PUSH",
        mode: "Battle Royale • Squad",
        type: "BR",
        time: "16:30",
        duration: 20,
        entry: 15,
        map: "Purgatory",
        suspended: false
    },

    {
        id: "BR-003",
        title: "BERSERK SQUAD",
        mode: "Battle Royale • Squad",
        type: "BR",
        time: "17:00",
        duration: 20,
        entry: 25,
        map: "Bermuda",
        suspended: false
    },

    {
        id: "BR-004",
        title: "SURVIVAL NIGHT",
        mode: "Battle Royale • Squad",
        type: "BR",
        time: "17:30",
        duration: 20,
        entry: 20,
        map: "Kalahari",
        suspended: false
    },

    {
        id: "BR-005",
        title: "BOOYAH BATTLE",
        mode: "Battle Royale • Squad",
        type: "BR",
        time: "18:00",
        duration: 20,
        entry: 30,
        map: "Bermuda",
        suspended: false
    },

    {
        id: "BR-006",
        title: "PRO SQUAD WAR",
        mode: "Battle Royale • Squad",
        type: "BR",
        time: "19:00",
        duration: 20,
        entry: 25,
        map: "Alpine",
        suspended: false
    },

    {
        id: "BR-007",
        title: "LAST SURVIVOR",
        mode: "Battle Royale • Squad",
        type: "BR",
        time: "20:00",
        duration: 20,
        entry: 20,
        map: "Purgatory",
        suspended: false
    },

    {
        id: "BR-008",
        title: "NIGHT BOOYAH",
        mode: "Battle Royale • Squad",
        type: "BR",
        time: "21:30",
        duration: 20,
        entry: 30,
        map: "Bermuda",
        suspended: false
    },

    {
        id: "CS-001",
        title: "CLASH SQUAD PRO",
        mode: "Clash Squad • 4v4",
        type: "CS",
        time: "18:30",
        duration: 20,
        entry: 10,
        map: "Random",
        suspended: false
    },

    {
        id: "CS-002",
        title: "RUSH SQUAD",
        mode: "Clash Squad • 4v4",
        type: "CS",
        time: "20:30",
        duration: 20,
        entry: 20,
        map: "Random",
        suspended: false
    },

    {
        id: "CS-003",
        title: "FINAL CLASH",
        mode: "Clash Squad • 4v4",
        type: "CS",
        time: "22:00",
        duration: 20,
        entry: 25,
        map: "Random",
        suspended: false
    },

    {
        id: "CSH-001",
        title: "HEADSHOT ONLY",
        mode: "Clash Squad • Headshot",
        type: "CS HEADSHOT",
        time: "19:30",
        duration: 20,
        entry: 15,
        map: "Kalahari",
        suspended: false
    },

    {
        id: "CSH-002",
        title: "ONE TAP ARENA",
        mode: "Clash Squad • Headshot",
        type: "CS HEADSHOT",
        time: "22:30",
        duration: 20,
        entry: 20,
        map: "Random",
        suspended: false
    },

    {
        id: "LW-001",
        title: "LONE WOLF DUEL",
        mode: "Lone Wolf • 1v1",
        type: "LW",
        time: "21:00",
        duration: 20,
        entry: 10,
        map: "Iron Cage",
        suspended: false
    },

    {
        id: "LW-002",
        title: "LONE WOLF ARENA",
        mode: "Lone Wolf • 1v1",
        type: "LW",
        time: "23:00",
        duration: 20,
        entry: 20,
        map: "Iron Cage",
        suspended: false
    }

];


/* =====================================
        USER JOIN HISTORY

        FUTURE DATABASE STRUCTURE:

        userId
        matchId
        joinedAt
        result
===================================== */

const userMatchHistory = [

    {
        userId: "USER-001",

        matchId: "BR-001",

        joinedAt: "2026-09-01T15:30:00",

        result: {
            rank: 1,
            kills: 6,
            reward: 130
        }
    },


    {
        userId: "USER-001",

        matchId: "BR-003",

        joinedAt: "2026-09-01T16:45:00",

        result: {
            rank: 4,
            kills: 3,
            reward: 45
        }
    },


    {
        userId: "USER-001",

        matchId: "CS-001",

        joinedAt: "2026-09-01T17:20:00",

        result: null
    },


    {
        userId: "USER-001",

        matchId: "BR-007",

        joinedAt: "2026-09-01T18:10:00",

        result: null
    },


    {
        userId: "USER-001",

        matchId: "LW-002",

        joinedAt: "2026-09-01T18:30:00",

        result: null
    }

];


/* =====================================
        ACTIVE TAB
===================================== */

let activeStatus = "upcoming";


/* =====================================
        GET MATCH STATUS

        BEFORE START
        → UPCOMING

        START TO + DURATION
        → ONGOING

        AFTER DURATION
        → COMPLETED
===================================== */

function getMatchStatus(match){


    const now = new Date();


    const currentMinutes =

        now.getHours() * 60
        +
        now.getMinutes();


    const [hours, minutes] =

        match.time
        .split(":")
        .map(Number);


    const matchStartMinutes =

        hours * 60
        +
        minutes;


    const matchEndMinutes =

        matchStartMinutes
        +
        match.duration;


    if(

        currentMinutes
        <
        matchStartMinutes

    ){

        return "upcoming";

    }


    if(

        currentMinutes
        >=
        matchStartMinutes

        &&

        currentMinutes
        <=
        matchEndMinutes

    ){

        return "ongoing";

    }


    return "completed";

}


/* =====================================
        FORMAT TIME
===================================== */

function formatMatchTime(time){


    let [hour, minute] =

        time
        .split(":")
        .map(Number);


    let period =

        hour >= 12
            ? "PM"
            : "AM";


    if(hour > 12){

        hour -= 12;

    }


    if(hour === 0){

        hour = 12;

    }


    return `${hour}:${String(minute).padStart(2, "0")} ${period}`;

}


/* =====================================
        GET CURRENT USER MATCHES
===================================== */

function getCurrentUserMatches(){


    return userMatchHistory

        .filter(

            history =>

                history.userId
                ===
                currentUserId

        )

        .map(history => {


            const match =

                matchesData.find(

                    item =>

                        item.id
                        ===
                        history.matchId

                );


            if(

                !match
                ||
                match.suspended

            ){

                return null;

            }


            return {

                ...match,

                joinedAt:

                    history.joinedAt,

                result:

                    history.result,

                currentStatus:

                    getMatchStatus(match)

            };


        })

        .filter(

            match => match !== null

        );

}


/* =====================================
        LAST 24 HOURS CHECK

        IMPORTANT:

        COMPLETED MATCHES ONLY
        older than 24 hours
        will not be displayed.
===================================== */

function isWithinLast24Hours(joinedAt){


    const joinedTime =

        new Date(joinedAt);


    const now =

        new Date();


    const difference =

        now
        -
        joinedTime;


    const twentyFourHours =

        24
        *
        60
        *
        60
        *
        1000;


    return difference <= twentyFourHours;

}


/* =====================================
        FILTER MY MATCHES
===================================== */

function getFilteredMatches(){


    const myMatches =

        getCurrentUserMatches();


    return myMatches.filter(match => {


        /* UPCOMING */

        if(

            activeStatus
            ===
            "upcoming"

        ){

            return

                match.currentStatus
                ===
                "upcoming";

        }


        /* ONGOING */

        if(

            activeStatus
            ===
            "ongoing"

        ){

            return

                match.currentStatus
                ===
                "ongoing";

        }


        /* COMPLETED HISTORY */

        if(

            activeStatus
            ===
            "completed"

        ){

            return (

                match.currentStatus
                ===
                "completed"

                &&

                isWithinLast24Hours(
                    match.joinedAt
                )

            );

        }


    });

}


/* =====================================
        CREATE RESULT HTML
===================================== */

function createResultSection(match){


    if(

        !match.result

    ){

        return `

            <div class="match-result">

                <div class="result-title">

                    <i class="ri-trophy-line"></i>

                    RESULT PROCESSING

                </div>


                <div
                    style="
                        color:#777;
                        font-size:8px;
                    "
                >

                    Result will be updated soon.

                </div>


            </div>

        `;

    }


    return `

        <div class="match-result">


            <div class="result-title">

                <i class="ri-trophy-line"></i>

                MATCH RESULT

            </div>


            <div class="result-grid">


                <div class="result-item">

                    <span>RANK</span>

                    <strong>
                        #${match.result.rank}
                    </strong>

                </div>


                <div class="result-item">

                    <span>KILLS</span>

                    <strong>
                        ${match.result.kills}
                    </strong>

                </div>


                <div
                    class="
                        result-item
                        reward
                    "
                >

                    <span>REWARD</span>

                    <strong>
                        ₹${match.result.reward}
                    </strong>

                </div>


            </div>


        </div>

    `;

}


/* =====================================
        RENDER MATCHES
===================================== */

function renderMyMatches(){


    const container =

        document.getElementById(
            "myMatchesList"
        );


    const emptyState =

        document.getElementById(
            "emptyState"
        );


    const filteredMatches =

        getFilteredMatches();


    container.innerHTML = "";


    /* EMPTY */

    if(

        filteredMatches.length === 0

    ){


        emptyState.style.display =

            "flex";


        updateEmptyText();


        return;

    }


    emptyState.style.display =

        "none";


    /* CREATE CARDS */

    filteredMatches.forEach(match => {


        let middleSection = "";


        /* ONGOING */

        if(

            match.currentStatus
            ===
            "ongoing"

        ){

            middleSection = `

                <div class="ongoing-info">


                    <div
                        class="
                            ongoing-info-left
                        "
                    >

                        <i class="ri-live-line"></i>


                        <div>

                            <strong>
                                MATCH IN PROGRESS
                            </strong>

                            <span>
                                Join room and play now
                            </span>

                        </div>


                    </div>


                    <div
                        class="live-label"
                    >

                        LIVE

                    </div>


                </div>

            `;

        }


        /* COMPLETED */

        if(

            match.currentStatus
            ===
            "completed"

        ){

            middleSection =

                createResultSection(
                    match
                );

        }


        let actionText =

            "UPCOMING";


        if(

            match.currentStatus
            ===
            "ongoing"

        ){

            actionText =

                "PLAYING";

        }


        if(

            match.currentStatus
            ===
            "completed"

        ){

            actionText =

                "FINISHED";

        }


        const card = `


            <article
                class="
                    my-match-card
                    ${match.currentStatus}
                "
            >


                <!-- TOP -->

                <div
                    class="match-card-top"
                >


                    <div>


                        <div
                            class="match-id"
                        >

                            ID:
                            ${match.id}

                        </div>


                        <h2
                            class="match-title"
                        >

                            ${match.title}

                        </h2>


                        <div
                            class="match-mode"
                        >

                            ${match.mode}

                        </div>


                    </div>


                    <div
                        class="
                            match-status
                            ${match.currentStatus}
                        "
                    >

                        ${match.currentStatus.toUpperCase()}

                    </div>


                </div>



                <!-- INFO -->

                <div
                    class="match-info-row"
                >


                    <div
                        class="match-info"
                    >

                        <span
                            class="
                                match-info-label
                            "
                        >

                            ENTRY

                        </span>


                        <span
                            class="
                                match-info-value
                            "
                        >

                            ₹${match.entry}

                        </span>


                    </div>



                    <div
                        class="match-info"
                    >

                        <span
                            class="
                                match-info-label
                            "
                        >

                            TIME

                        </span>


                        <span
                            class="
                                match-info-value
                            "
                        >

                            ${formatMatchTime(match.time)}

                        </span>


                    </div>



                    <div
                        class="match-info"
                    >

                        <span
                            class="
                                match-info-label
                            "
                        >

                            MAP

                        </span>


                        <span
                            class="
                                match-info-value
                            "
                        >

                            ${match.map}

                        </span>


                    </div>


                </div>



                <!-- JOIN INFO -->

                <div
                    class="join-info"
                >


                    <div
                        class="
                            join-info-left
                        "
                    >

                        <i
                            class="
                                ri-checkbox-circle-line
                            "
                        ></i>


                        MATCH JOINED

                    </div>


                    <div
                        class="
                            join-info-right
                        "
                    >

                        Joined

                    </div>


                </div>



                <!-- STATUS SPECIFIC -->

                ${middleSection}



                <!-- ACTIONS -->

                <div
                    class="match-actions"
                >


                    <a

                        href="
                            match-details.html
                            ?id=${match.id}
                        "

                        class="
                            view-details-btn
                        "

                    >

                        VIEW DETAILS

                        <i
                            class="
                                ri-arrow-right-line
                            "
                        ></i>

                    </a>



                    <div
                        class="
                            match-action-status
                        "
                    >

                        ${actionText}

                    </div>


                </div>


            </article>


        `;


        container.insertAdjacentHTML(

            "beforeend",

            card

        );


    });


    updateCounters();

}


/* =====================================
        UPDATE COUNTERS
===================================== */

function updateCounters(){


    const allMatches =

        getCurrentUserMatches();


    const upcoming =

        allMatches.filter(

            match =>

                match.currentStatus
                ===
                "upcoming"

        );


    const ongoing =

        allMatches.filter(

            match =>

                match.currentStatus
                ===
                "ongoing"

        );


    const completed =

        allMatches.filter(

            match =>

                match.currentStatus
                ===
                "completed"

                &&

                isWithinLast24Hours(
                    match.joinedAt
                )

        );


    document.getElementById(
        "upcomingCount"
    ).textContent =

        upcoming.length;


    document.getElementById(
        "ongoingCount"
    ).textContent =

        ongoing.length;


    document.getElementById(
        "completedCount"
    ).textContent =

        completed.length;


    document.getElementById(
        "totalMyMatches"
    ).textContent =

        allMatches.length;

}


/* =====================================
        EMPTY TEXT
===================================== */

function updateEmptyText(){


    const emptyText =

        document.getElementById(
            "emptyText"
        );


    if(

        activeStatus
        ===
        "upcoming"

    ){

        emptyText.textContent =

            "You have no upcoming matches.";

    }


    if(

        activeStatus
        ===
        "ongoing"

    ){

        emptyText.textContent =

            "You have no matches running right now.";

    }


    if(

        activeStatus
        ===
        "completed"

    ){

        emptyText.textContent =

            "No completed match history in the last 24 hours.";

    }

}


/* =====================================
        TAB SYSTEM
===================================== */

const matchTabs =

    document.querySelectorAll(
        ".match-tab"
    );


matchTabs.forEach(tab => {


    tab.addEventListener(

        "click",

        function(){


            matchTabs.forEach(item => {


                item.classList.remove(
                    "active"
                );


            });


            this.classList.add(
                "active"
            );


            activeStatus =

                this.dataset.status;


            updateListHeader();


            renderMyMatches();


        }

    );


});


/* =====================================
        UPDATE LIST HEADER
===================================== */

function updateListHeader(){


    const title =

        document.getElementById(
            "matchListTitle"
        );


    const description =

        document.getElementById(
            "matchListDescription"
        );


    if(

        activeStatus
        ===
        "upcoming"

    ){

        title.textContent =

            "UPCOMING MATCHES";


        description.textContent =

            "Matches you have already joined.";

    }


    if(

        activeStatus
        ===
        "ongoing"

    ){

        title.textContent =

            "ONGOING MATCHES";


        description.textContent =

            "Matches currently in progress.";

    }


    if(

        activeStatus
        ===
        "completed"

    ){

        title.textContent =

            "MATCH HISTORY";


        description.textContent =

            "Completed matches from the last 24 hours.";

    }

}


/* =====================================
        CURRENT TIME
===================================== */

function updateCurrentTime(){


    const now =

        new Date();


    const hours =

        String(
            now.getHours()
        ).padStart(
            2,
            "0"
        );


    const minutes =

        String(
            now.getMinutes()
        ).padStart(
            2,
            "0"
        );


    document.getElementById(
        "currentTime"
    ).textContent =

        `TIME: ${hours}:${minutes}`;

}


/* =====================================
        REFRESH SYSTEM
===================================== */

function refreshSystem(){


    updateCurrentTime();


    renderMyMatches();


}


/* =====================================
        INITIAL LOAD
===================================== */

refreshSystem();


/* Refresh every 30 seconds */

setInterval(

    refreshSystem,

    30000

);