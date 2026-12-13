import {icons, cardsContent} from "./data.js"
document.addEventListener("DOMContentLoaded", () => {
    function cardIcons(){
        let font = 'fa-solid';
        let dates = document.querySelectorAll('.date');
        let times = document.querySelectorAll('.time');
        let locations = document.querySelectorAll('.location');
        let categories = document.querySelectorAll('.category');

        dates.forEach((date) => {
            date.classList.add(font, icons.date);
            date.style.color = '#2f8fea';
        });
        times.forEach((time) => {
            time.classList.add(font, icons.time);
            time.style.color = '#2f8fea';
        });
        locations.forEach((location) => {
            location.classList.add(font, icons.location);
            location.style.color = '#2f8fea';
        });
        categories.forEach((category) => {
            category.classList.add(font, icons.category);
            category.style.color = '#2f8fea';
        });
    }cardIcons()

    function cardContent(){
        //events cards
        let introToReact = document.querySelectorAll('.introToReact');
        let securingTheEdge = document.querySelectorAll('.securingTheEdge');
        let dataStorytellingWithPython = document.querySelectorAll('.dataStorytellingWithPython');
        let figmaToFrontend = document.querySelectorAll('.figmaToFrontend');
        let networkingFoundationsBootcamp = document.querySelectorAll('.networkingFoundationsBootcamp');
        let buildARagStudyAssistant = document.querySelectorAll('.buildARagStudyAssistant');
        let campusAppDesignChallenge = document.querySelectorAll('.campusAppDesignChallenge');
        let cloudAndContainersSeminar = document.querySelectorAll('.cloudAndContainersSeminar');
        let nexusOrientationNight2026 = document.querySelectorAll('.nexusOrientationNight2026');
        let gitAndGitHubPullRequest = document.querySelectorAll('.gitAndGitHubPullRequest');
        let campusHackDayAutumnEdition = document.querySelectorAll('.campusHackDayAutumnEdition');
        
        //All Events
        //Upcoming Events
        introToReact.forEach(() => {
            let image = document.querySelector('.introToReact-image');
            let title = document.querySelector('.introToReact h3');
            let des = document.querySelector('.introToReact p');
            let date = document.querySelector('.introToReact .date-p');
            let time = document.querySelector('.introToReact .time-p');
            let location = document.querySelector('.introToReact .location-p');
            let category = document.querySelector('.introToReact .category-p');
            let neutBadge = document.querySelector('.introToReact .neut-badge');
            let successBadge = document.querySelector('.introToReact .success-badge');
            let details = document.querySelector('.introToReact .details');

            image.style.background = `url("${cardsContent.introToReact.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.introToReact.title;
            des.textContent = cardsContent.introToReact.des;
            date.textContent = cardsContent.introToReact.eventInfo.date;
            time.textContent = cardsContent.introToReact.eventInfo.time;
            location.textContent = cardsContent.introToReact.eventInfo.location;
            category.textContent = cardsContent.introToReact.eventInfo.category;
            neutBadge.textContent = cardsContent.introToReact.neutBadge;
            successBadge.textContent = cardsContent.introToReact.successBadge;
            details.textContent = cardsContent.introToReact.details;
        });

        securingTheEdge.forEach(() => {
            let image = document.querySelector('.security-the-edge-img');
            let title = document.querySelector('.securingTheEdge h3');
            let des = document.querySelector('.securingTheEdge p');
            let date = document.querySelector('.securingTheEdge .date-p');
            let time = document.querySelector('.securingTheEdge .time-p');
            let location = document.querySelector('.securingTheEdge .location-p');
            let category = document.querySelector('.securingTheEdge .category-p');
            let neutBadge = document.querySelector('.securingTheEdge .neut-badge');
            let successBadge = document.querySelector('.securingTheEdge .success-badge');
            let details = document.querySelector('.securingTheEdge .details');

            image.style.background = `url("${cardsContent.securingTheEdge.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.securingTheEdge.title;
            des.textContent = cardsContent.securingTheEdge.des;
            date.textContent = cardsContent.securingTheEdge.eventInfo.date;
            time.textContent = cardsContent.securingTheEdge.eventInfo.time;
            location.textContent = cardsContent.securingTheEdge.eventInfo.location;
            category.textContent = cardsContent.securingTheEdge.eventInfo.category;
            neutBadge.textContent = cardsContent.securingTheEdge.neutBadge;
            successBadge.textContent = cardsContent.securingTheEdge.successBadge;
            details.textContent = cardsContent.securingTheEdge.details;
        });

        dataStorytellingWithPython.forEach(() => {
            let image = document.querySelector('.data-storytelling-img');
            let title = document.querySelector('.dataStorytellingWithPython h3');
            let des = document.querySelector('.dataStorytellingWithPython p');
            let date = document.querySelector('.dataStorytellingWithPython .date-p');
            let time = document.querySelector('.dataStorytellingWithPython .time-p');
            let location = document.querySelector('.dataStorytellingWithPython .location-p');
            let category = document.querySelector('.dataStorytellingWithPython .category-p');
            let neutBadge = document.querySelector('.dataStorytellingWithPython .neut-badge');
            let successBadge = document.querySelector('.dataStorytellingWithPython .success-badge');
            let details = document.querySelector('.dataStorytellingWithPython .details');

            image.style.background = `url("${cardsContent.dataStorytellingWithPython.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.dataStorytellingWithPython.title;
            des.textContent = cardsContent.dataStorytellingWithPython.des;
            date.textContent = cardsContent.dataStorytellingWithPython.eventInfo.date;
            time.textContent = cardsContent.dataStorytellingWithPython.eventInfo.time;
            location.textContent = cardsContent.dataStorytellingWithPython.eventInfo.location;
            category.textContent = cardsContent.dataStorytellingWithPython.eventInfo.category;
            neutBadge.textContent = cardsContent.dataStorytellingWithPython.neutBadge;
            successBadge.textContent = cardsContent.dataStorytellingWithPython.successBadge;
            details.textContent = cardsContent.dataStorytellingWithPython.details;
        });

        figmaToFrontend.forEach(() => {
            let image = document.querySelector('.figma-to-front-img');
            let title = document.querySelector('.figmaToFrontend h3');
            let des = document.querySelector('.figmaToFrontend p');
            let date = document.querySelector('.figmaToFrontend .date-p');
            let time = document.querySelector('.figmaToFrontend .time-p');
            let location = document.querySelector('.figmaToFrontend .location-p');
            let category = document.querySelector('.figmaToFrontend .category-p');
            let neutBadge = document.querySelector('.figmaToFrontend .neut-badge');
            let successBadge = document.querySelector('.figmaToFrontend .success-badge');
            let details = document.querySelector('.figmaToFrontend .details');

            image.style.background = `url("${cardsContent.figmaToFrontend.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.figmaToFrontend.title;
            des.textContent = cardsContent.figmaToFrontend.des;
            date.textContent = cardsContent.figmaToFrontend.eventInfo.date;
            time.textContent = cardsContent.figmaToFrontend.eventInfo.time;
            location.textContent = cardsContent.figmaToFrontend.eventInfo.location;
            category.textContent = cardsContent.figmaToFrontend.eventInfo.category;
            neutBadge.textContent = cardsContent.figmaToFrontend.neutBadge;
            successBadge.textContent = cardsContent.figmaToFrontend.successBadge;
            details.textContent = cardsContent.figmaToFrontend.details;
        });

        networkingFoundationsBootcamp.forEach(() => {
            let image = document.querySelector('.network-foundation-img');
            let title = document.querySelector('.networkingFoundationsBootcamp h3');
            let des = document.querySelector('.networkingFoundationsBootcamp p');
            let date = document.querySelector('.networkingFoundationsBootcamp .date-p');
            let time = document.querySelector('.networkingFoundationsBootcamp .time-p');
            let location = document.querySelector('.networkingFoundationsBootcamp .location-p');
            let category = document.querySelector('.networkingFoundationsBootcamp .category-p');
            let neutBadge = document.querySelector('.networkingFoundationsBootcamp .neut-badge');
            let successBadge = document.querySelector('.networkingFoundationsBootcamp .success-badge');
            let details = document.querySelector('.networkingFoundationsBootcamp .details');

            image.style.background = `url("${cardsContent.networkingFoundationsBootcamp.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.networkingFoundationsBootcamp.title;
            des.textContent = cardsContent.networkingFoundationsBootcamp.des;
            date.textContent = cardsContent.networkingFoundationsBootcamp.eventInfo.date;
            time.textContent = cardsContent.networkingFoundationsBootcamp.eventInfo.time;
            location.textContent = cardsContent.networkingFoundationsBootcamp.eventInfo.location;
            category.textContent = cardsContent.networkingFoundationsBootcamp.eventInfo.category;
            neutBadge.textContent = cardsContent.networkingFoundationsBootcamp.neutBadge;
            successBadge.textContent = cardsContent.networkingFoundationsBootcamp.successBadge;
            details.textContent = cardsContent.networkingFoundationsBootcamp.details;
        });

        buildARagStudyAssistant.forEach(() => {
            let image = document.querySelector('.buil-a-RAG-img');
            let title = document.querySelector('.buildARagStudyAssistant h3');
            let des = document.querySelector('.buildARagStudyAssistant p');
            let date = document.querySelector('.buildARagStudyAssistant .date-p');
            let time = document.querySelector('.buildARagStudyAssistant .time-p');
            let location = document.querySelector('.buildARagStudyAssistant .location-p');
            let category = document.querySelector('.buildARagStudyAssistant .category-p');
            let neutBadge = document.querySelector('.buildARagStudyAssistant .neut-badge');
            let successBadge = document.querySelector('.buildARagStudyAssistant .success-badge');
            let details = document.querySelector('.buildARagStudyAssistant .details');
            
            image.style.background = `url("${cardsContent.buildARagStudyAssistant.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.buildARagStudyAssistant.title;
            des.textContent = cardsContent.buildARagStudyAssistant.des;
            date.textContent = cardsContent.buildARagStudyAssistant.eventInfo.date;
            time.textContent = cardsContent.buildARagStudyAssistant.eventInfo.time;
            location.textContent = cardsContent.buildARagStudyAssistant.eventInfo.location;
            category.textContent = cardsContent.buildARagStudyAssistant.eventInfo.category;
            neutBadge.textContent = cardsContent.buildARagStudyAssistant.neutBadge;
            successBadge.textContent = cardsContent.buildARagStudyAssistant.successBadge;
            details.textContent = cardsContent.buildARagStudyAssistant.details;
        });
        
        //The rest of Events
        campusAppDesignChallenge.forEach(() => {
            let image = document.querySelector('.campus-app-design-img');
            let title = document.querySelector('.campusAppDesignChallenge h3');
            let des = document.querySelector('.campusAppDesignChallenge p');
            let date = document.querySelector('.campusAppDesignChallenge .date-p');
            let time = document.querySelector('.campusAppDesignChallenge .time-p');
            let location = document.querySelector('.campusAppDesignChallenge .location-p');
            let category = document.querySelector('.campusAppDesignChallenge .category-p');
            let neutBadge = document.querySelector('.campusAppDesignChallenge .neut-badge');
            let successBadge = document.querySelector('.campusAppDesignChallenge .success-badge');
            let details = document.querySelector('.campusAppDesignChallenge .details');
            
            image.style.background = `url("${cardContent.campusAppDesignChallenge.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.campusAppDesignChallenge.title;
            des.textContent = cardsContent.campusAppDesignChallenge.des;
            date.textContent = cardsContent.campusAppDesignChallenge.eventInfo.date;
            time.textContent = cardsContent.campusAppDesignChallenge.eventInfo.time;
            location.textContent = cardsContent.campusAppDesignChallenge.eventInfo.location;
            category.textContent = cardsContent.campusAppDesignChallenge.eventInfo.category;
            neutBadge.textContent = cardsContent.campusAppDesignChallenge.neutBadge;
            successBadge.textContent = cardsContent.campusAppDesignChallenge.successBadge;
            details.textContent = cardsContent.campusAppDesignChallenge.details;
        });
        
        cloudAndContainersSeminar.forEach(() => {
            let image = document.querySelector('.cloud-img');
            let title = document.querySelector('.cloudAndContainersSeminar h3');
            let des = document.querySelector('.cloudAndContainersSeminar p');
            let date = document.querySelector('.cloudAndContainersSeminar .date-p');
            let time = document.querySelector('.cloudAndContainersSeminar .time-p');
            let location = document.querySelector('.cloudAndContainersSeminar .location-p');
            let category = document.querySelector('.cloudAndContainersSeminar .category-p');
            let neutBadge = document.querySelector('.cloudAndContainersSeminar .neut-badge');
            let successBadge = document.querySelector('.cloudAndContainersSeminar .success-badge');
            let details = document.querySelector('.cloudAndContainersSeminar .details');
            
            image.style.background = `url("${cardContent.cloudAndContainersSeminar.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.cloudAndContainersSeminar.title;
            des.textContent = cardsContent.cloudAndContainersSeminar.des;
            date.textContent = cardsContent.cloudAndContainersSeminar.eventInfo.date;
            time.textContent = cardsContent.cloudAndContainersSeminar.eventInfo.time;
            location.textContent = cardsContent.cloudAndContainersSeminar.eventInfo.location;
            category.textContent = cardsContent.cloudAndContainersSeminar.eventInfo.category;
            neutBadge.textContent = cardsContent.cloudAndContainersSeminar.neutBadge;
            successBadge.textContent = cardsContent.campusAppDesignChallenge.successBadge;
            details.textContent = cardsContent.campusAppDesignChallenge.details;
        });
        
        nexusOrientationNight2026.forEach(() => {
            let image = document.querySelector('.nexus-img');
            let title = document.querySelector('.nexusOrientationNight2026 h3');
            let des = document.querySelector('.nexusOrientationNight2026 p');
            let date = document.querySelector('.nexusOrientationNight2026 .date-p');
            let category = document.querySelector('.nexusOrientationNight2026 .category-p');
            let neutBadge = document.querySelector('.nexusOrientationNight2026 .neut-badge');
            let information = document.querySelector('.nexusOrientationNight2026 .information');
            let details = document.querySelector('.nexusOrientationNight2026 .details');
            
            image.style.background = `url("${cardsContent.nexusOrientationNight2026.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.nexusOrientationNight2026.title;
            des.textContent = cardsContent.nexusOrientationNight2026.des;
            date.textContent = cardsContent.nexusOrientationNight2026.eventInfo.date;
            category.textContent = cardsContent.nexusOrientationNight2026.eventInfo.category;
            neutBadge.textContent = cardsContent.nexusOrientationNight2026.neutBadge;
            information.textContent = cardsContent.nexusOrientationNight2026.eventInformation;
            details.textContent = cardsContent.nexusOrientationNight2026.details;
        });
        
        gitAndGitHubPullRequest.forEach(() => {
            let image = document.querySelector('.git-img');
            let title = document.querySelector('.gitAndGitHubPullRequest h3');
            let des = document.querySelector('.gitAndGitHubPullRequest p');
            let date = document.querySelector('.gitAndGitHubPullRequest .date-p');
            let category = document.querySelector('.gitAndGitHubPullRequest .category-p');
            let neutBadge = document.querySelector('.gitAndGitHubPullRequest .neut-badge');
            let information = document.querySelector('.gitAndGitHubPullRequest .information');
            let details = document.querySelector('.gitAndGitHubPullRequest .details');
            
            image.style.background = `url("${cardsContent.gitAndGitHubPullRequest.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.gitAndGitHubPullRequest.title;
            des.textContent = cardsContent.gitAndGitHubPullRequest.des;
            date.textContent = cardsContent.gitAndGitHubPullRequest.eventInfo.date;
            category.textContent = cardsContent.gitAndGitHubPullRequest.eventInfo.category;
            neutBadge.textContent = cardsContent.gitAndGitHubPullRequest.neutBadge;
            information.textContent = cardsContent.gitAndGitHubPullRequest.eventInformation;
            details.textContent = cardsContent.gitAndGitHubPullRequest.details;
        });
        
        campusHackDayAutumnEdition.forEach(() => {
            let image = document.querySelector('.campusHack-img');
            let title = document.querySelector('.campusHackDayAutumnEdition h3');
            let des = document.querySelector('.campusHackDayAutumnEdition p');
            let date = document.querySelector('.campusHackDayAutumnEdition .date-p');
            let category = document.querySelector('.campusHackDayAutumnEdition .category-p');
            let neutBadge = document.querySelector('.campusHackDayAutumnEdition .neut-badge');
            let information = document.querySelector('.campusHackDayAutumnEdition .information');
            let details = document.querySelector('.campusHackDayAutumnEdition .details');
            
            image.style.background = `url("${cardsContent.campusHackDayAutumnEdition.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.campusHackDayAutumnEdition.title;
            des.textContent = cardsContent.campusHackDayAutumnEdition.des;
            date.textContent = cardsContent.campusHackDayAutumnEdition.eventInfo.date;
            category.textContent = cardsContent.campusHackDayAutumnEdition.eventInfo.category;
            neutBadge.textContent = cardsContent.campusHackDayAutumnEdition.neutBadge;
            information.textContent = cardsContent.campusHackDayAutumnEdition.eventInformation;
            details.textContent = cardsContent.campusHackDayAutumnEdition.details;
        });
    }cardContent();
});
