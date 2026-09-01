/* =========================================
                MATCHES DATA
========================================= */

const matchesData = [

    /* =====================================
                BATTLE ROYALE
                TOTAL = 8
    ===================================== */


    {
        id: "BR-001",

        title: "SQUAD SURVIVAL",

        mode: "Battle Royale • Squad",

        type: "BR",

        time: "16:00",

        duration: 20,

        entry: 20,

        map: "Bermuda",

        perKill: 5,

        booyah: 100,

        joined: 12,

        totalPlayers: 48,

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

        perKill: 4,

        booyah: 120,

        joined: 31,

        totalPlayers: 48,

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

        perKill: 7,

        booyah: 150,

        joined: 22,

        totalPlayers: 48,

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

        perKill: 5,

        booyah: 130,

        joined: 9,

        totalPlayers: 48,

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

        perKill: 8,

        booyah: 200,

        joined: 35,

        totalPlayers: 48,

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

        perKill: 6,

        booyah: 180,

        joined: 18,

        totalPlayers: 48,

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

        perKill: 5,

        booyah: 150,

        joined: 41,

        totalPlayers: 48,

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

        perKill: 10,

        booyah: 250,

        joined: 15,

        totalPlayers: 48,

        suspended: false
    },



    /* =====================================
                CLASH SQUAD
                TOTAL = 3
    ===================================== */


    {
        id: "CS-001",

        title: "CLASH SQUAD PRO",

        mode: "Clash Squad • 4v4",

        type: "CS",

        time: "18:30",

        duration: 20,

        entry: 10,

        map: "Random",

        perKill: 0,

        booyah: 150,

        joined: 5,

        totalPlayers: 8,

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

        perKill: 0,

        booyah: 200,

        joined: 7,

        totalPlayers: 8,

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

        perKill: 0,

        booyah: 250,

        joined: 2,

        totalPlayers: 8,

        suspended: false
    },



    /* =====================================
                CS HEADSHOT
                TOTAL = 2
    ===================================== */


    {
        id: "CSH-001",

        title: "HEADSHOT ONLY",

        mode: "Clash Squad • Headshot",

        type: "CS HEADSHOT",

        time: "19:30",

        duration: 20,

        entry: 15,

        map: "Kalahari",

        perKill: 10,

        booyah: 120,

        joined: 3,

        totalPlayers: 8,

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

        perKill: 15,

        booyah: 200,

        joined: 1,

        totalPlayers: 8,

        suspended: false
    },



    /* =====================================
                LONE WOLF
                TOTAL = 2
    ===================================== */


    {
        id: "LW-001",

        title: "LONE WOLF DUEL",

        mode: "Lone Wolf • 1v1",

        type: "LW",

        time: "21:00",

        duration: 20,

        entry: 10,

        map: "Iron Cage",

        perKill: 0,

        booyah: 80,

        joined: 1,

        totalPlayers: 2,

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

        perKill: 0,

        booyah: 150,

        joined: 0,

        totalPlayers: 2,

        suspended: false
    }

];


/* =========================================
            ACTIVE STATUS
========================================= */

let activeStatus = "upcoming";


/* =========================================
            GET MATCH STATUS
========================================= */

function getMatchStatus(match){


    const now = new Date();


    /* Current hours */

    const currentHour =

        now.getHours();


    /* Current minutes */

    const currentMinute =

        now.getMinutes();


    /* Convert current time to minutes */

    const currentTimeInMinutes =

        currentHour * 60
        +
        currentMinute;


    /* Split match time */

    const timeParts =

        match.time.split(":");


    const matchHour =

        Number(timeParts[0]);


    const matchMinute =

        Number(timeParts[1]);


    /* Match start time in minutes */

    const matchStartTime =

        matchHour * 60
        +
        matchMinute;


    /* Match end time */

    const matchEndTime =

        matchStartTime
        +
        match.duration;


    /* =====================================
            UPCOMING
    ===================================== */

    if(

        currentTimeInMinutes
        <
        matchStartTime

    ){

        return "upcoming";

    }


    /* =====================================
            ONGOING
    ===================================== */

    if(

        currentTimeInMinutes
        >=
        matchStartTime

        &&

        currentTimeInMinutes
        <=
        matchEndTime

    ){

        return "ongoing";

    }


    /* =====================================
            COMPLETED
    ===================================== */

    return "completed";

}


/* =========================================
            FORMAT TIME
========================================= */

function formatMatchTime(time){


    const parts =

        time.split(":");


    let hour =

        Number(parts[0]);


    const minute =

        parts[1];


    let period =

        "AM";


    if(hour >= 12){

        period = "PM";

    }


    if(hour > 12){

        hour = hour - 12;

    }


    if(hour === 0){

        hour = 12;

    }


    return `

        ${hour}:${minute} ${period}

    `;

}


/* =========================================
            GET ACTIVE MATCHES
            REMOVE SUSPENDED
========================================= */

function getVisibleMatches(){


    return matchesData.filter(

        match =>

            match.suspended === false

    );

}


/* =========================================
            RENDER MATCHES
========================================= */

function renderMatches(){


    const matchesList =

        document.getElementById(
            "matchesList"
        );


    const emptyMatches =

        document.getElementById(
            "emptyMatches"
        );


    /* Get all visible matches */

    const visibleMatches =

        getVisibleMatches();


    /* Add automatic status */

    const matchesWithStatus =

        visibleMatches.map(

            match => {

                return {

                    ...match,

                    currentStatus:

                        getMatchStatus(
                            match
                        )

                };

            }

        );


    /* Filter selected tab */

    const filteredMatches =

        matchesWithStatus.filter(

            match =>

                match.currentStatus
                ===
                activeStatus

        );


    /* Clear old cards */

    matchesList.innerHTML = "";


    /* Empty state */

    if(

        filteredMatches.length === 0

    ){


        emptyMatches.style.display =

            "flex";


        return;

    }


    /* Hide empty state */

    emptyMatches.style.display =

        "none";


    /* =====================================
            CREATE MATCH CARDS
    ===================================== */

    filteredMatches.forEach(match => {


        /* Player progress */

        const progressPercentage =

            (
                match.joined
                /
                match.totalPlayers
            )

            *
            100;


        /* Join button */

        let buttonText =

            "JOIN MATCH";


        let buttonDisabled =

            "";


        if(

            match.currentStatus
            ===
            "completed"

        ){

            buttonText =

                "COMPLETED";


            buttonDisabled =

                "disabled";

        }


        if(

            match.currentStatus
            ===
            "ongoing"

        ){

            buttonText =

                "JOIN NOW";

        }


        /* =================================
                MATCH CARD HTML
        ================================= */

        const matchCard = `


            <article
                class="
                    match-card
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

                            ID: ${match.id}

                        </div>


                        <div
                            class="match-title"
                        >

                            ${match.title}

                        </div>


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


                    <!-- ENTRY -->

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



                    <!-- TIME -->

                    <div
                        class="match-info"
                    >

                        <span
                            class="
                                match-info-label
                            "
                        >

                            START TIME

                        </span>


                        <span
                            class="
                                match-info-value
                            "
                        >

                            ${formatMatchTime(match.time)}

                        </span>

                    </div>



                    <!-- MAP -->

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



                <!-- REWARDS -->

                <div
                    class="match-reward-row"
                >


                    <div
                        class="reward-item"
                    >

                        <i
                            class="
                                ri-crosshair-2-line
                            "
                        ></i>


                        <span>

                            Per Kill:

                            <strong>

                                ₹${match.perKill}

                            </strong>

                        </span>

                    </div>



                    <div
                        class="reward-item"
                    >

                        <i
                            class="
                                ri-trophy-line
                            "
                        ></i>


                        <span>

                            Booyah:

                            <strong>

                                ₹${match.booyah}

                            </strong>

                        </span>

                    </div>


                </div>



                <!-- PLAYERS -->

                <div
                    class="
                        match-player-section
                    "
                >


                    <i
                        class="
                            ri-group-line
                            player-joined-icon
                        "
                    ></i>



                    <div
                        class="player-count"
                    >

                        <span>

                            ${match.joined}

                        </span>

                        /

                        ${match.totalPlayers}

                    </div>



                    <!-- PROGRESS -->

                    <div
                        class="
                            player-progress
                        "
                    >

                        <div
                            class="
                                player-progress-fill
                            "

                            style="
                                width:
                                ${progressPercentage}%;
                            "
                        ></div>

                    </div>


                </div>



                <!-- ACTIONS -->

                <div
                    class="
                        match-card-actions
                    "
                >


                    <a

                        href="
                            match-details.html
                            ?id=${match.id}
                        "

                        class="
                            match-details-btn
                        "

                    >

                        VIEW DETAILS

                        <i
                            class="
                                ri-arrow-right-line
                            "
                        ></i>

                    </a>



                    <button

                        class="
                            match-join-btn
                        "

                        data-match-id="
                            ${match.id}
                        "

                        ${buttonDisabled}

                    >

                        ${buttonText}

                    </button>


                </div>


            </article>


        `;


        /* Insert card */

        matchesList.insertAdjacentHTML(

            "beforeend",

            matchCard

        );


    });


    /* Update counters */

    updateMatchCounters(
        matchesWithStatus
    );


}


/* =========================================
            UPDATE TAB COUNTS
========================================= */

function updateMatchCounters(matches){


    const upcomingMatches =

        matches.filter(

            match =>

                match.currentStatus
                ===
                "upcoming"

        );


    const ongoingMatches =

        matches.filter(

            match =>

                match.currentStatus
                ===
                "ongoing"

        );


    const completedMatches =

        matches.filter(

            match =>

                match.currentStatus
                ===
                "completed"

        );


    document.getElementById(
        "upcomingCount"
    ).textContent =

        upcomingMatches.length;


    document.getElementById(
        "ongoingCount"
    ).textContent =

        ongoingMatches.length;


    document.getElementById(
        "completedCount"
    ).textContent =

        completedMatches.length;


    document.getElementById(
        "totalActiveMatches"
    ).textContent =

        `${ongoingMatches.length} LIVE`;

}


/* =========================================
            TABS
========================================= */

const matchTabs =

    document.querySelectorAll(
        ".match-tab"
    );


matchTabs.forEach(tab => {


    tab.addEventListener(

        "click",

        function(){


            /* Remove active */

            matchTabs.forEach(

                item => {

                    item.classList.remove(
                        "active"
                    );

                }

            );


            /* Add active */

            this.classList.add(
                "active"
            );


            /* Update state */

            activeStatus =

                this.dataset.status;


            /* Title */

            const title =

                activeStatus
                .toUpperCase()
                +
                " MATCHES";


            document.getElementById(
                "matchListTitle"
            ).textContent =

                title;


            /* Render */

            renderMatches();


        }

    );


});


/* =========================================
            JOIN MATCH EVENT
========================================= */

document.addEventListener(

    "click",

    function(event){


        if(

            event.target.classList.contains(
                "match-join-btn"
            )

        ){


            const matchId =

                event.target.dataset.matchId;


            /* Find match */

            const match =

                matchesData.find(

                    item =>

                        item.id
                        ===
                        matchId

                );


            if(!match){

                return;

            }


            /* Match full check */

            if(

                match.joined
                >=
                match.totalPlayers

            ){

                alert(
                    "Match is already full!"
                );

                return;

            }


            console.log(

                "Join Match:",

                matchId

            );


            /*
                FUTURE BACKEND:

                POST /api/matches/join

                Send:

                {
                    matchId: matchId,
                    userId: currentUserId
                }


                Backend will:

                1. Check user already joined or not
                2. Check match suspended or not
                3. Check players full or not
                4. Deduct entry fee
                5. Add player
                6. Update joined count
            */


        }


    }

);


/* =========================================
            CURRENT TIME DISPLAY
========================================= */

function updateCurrentTime(){


    const now =

        new Date();


    const hours =

        now.getHours()
            .toString()
            .padStart(2, "0");


    const minutes =

        now.getMinutes()
            .toString()
            .padStart(2, "0");


    document.getElementById(
        "currentTime"
    ).textContent =

        `TIME: ${hours}:${minutes}`;


}


/* =========================================
            AUTO STATUS REFRESH
========================================= */

function refreshMatchSystem(){


    updateCurrentTime();


    renderMatches();


}


/* =========================================
            INITIAL LOAD
========================================= */

refreshMatchSystem();


/* Refresh every 30 seconds */

setInterval(

    refreshMatchSystem,

    30000

);