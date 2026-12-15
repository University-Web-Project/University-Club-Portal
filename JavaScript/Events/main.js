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

    function eventsFilter(){
        let appearedCards = [];
        let filterSection = document.querySelectorAll('.filter input');        
        //filter depending on category
        let catCheckboxs = document.querySelectorAll('.categories input');
        let cardsCat = document.querySelectorAll('.allEvents .neut-badge');
        let allCards = document.querySelectorAll('.event-card')

        catCheckboxs.forEach((checkbox) =>{
            checkbox.addEventListener('change', (event) => {
                let category = event.target.labels[0].textContent;
                
                if(event.target.checked){
                    cardsCat.forEach((cardCat) => {
                        let cardCategory = cardCat.textContent;

                        if(category.includes(cardCategory)){
                            let categoryCard = cardCat.closest('.event-card');
                            appearedCards.push(categoryCard);
                        }
                    });
                }
                else if(!event.target.checked){
                    cardsCat.forEach((cardCat) => {
                        let cardCategory = cardCat.textContent;
    
                        if(category.includes(cardCategory)){
                            let categoryCard = cardCat.closest('.event-card');
                            
                            if(appearedCards.includes(categoryCard)){
                                appearedCards = appearedCards.filter((card) => card != categoryCard);
                            }
                        }
                    });
                }

            });
        });

        //filter depending on department 
        let depCheckboxs = document.querySelectorAll('.departments input');
        let cardsDep = document.querySelectorAll('.allEvents .category-p');

        depCheckboxs.forEach((checkbox) => {
            checkbox.addEventListener('change', (event) =>{
                let department = event.target.labels[0].textContent;

                cardsDep.forEach((cardDep) => {
                    let cardDepartment = cardDep.textContent;
                    let departmentCard = cardDep.closest('.event-card');

                    if(event.target.checked){
                        if(department.includes(cardDepartment) || cardDepartment == 'All departments'){
                            appearedCards.push(departmentCard);
                        }
                    }
                    else if(!event.target.checked){
                        if(department.includes(cardDepartment)){
                            appearedCards.filter((card) => card != departmentCard)
                        }
                    }
                });
                
            });
        });

        filterSection.forEach((filter) => {
            filter.addEventListener('change', ()=> {
                allCards.forEach((card) => {
                    card.style.display = 'none';
                });
                appearedCards.forEach((card) => {
                    card.style.display = 'block'
                });
                
                //get all events if none of the checkboxs is checked
                let filterArray = Array.from(filterSection)
                let areUnChecked = filterArray.every((box) => !box.checked);

                if(areUnChecked){
                    allCards.forEach((card) => {
                        card.style.display = 'block';
                    })
                }
            });
        });
    }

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
        introToReact.forEach((card) => {
            let image = card.querySelector('.introToReact-image');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let time = card.querySelector('.time-p');
            let location = card.querySelector('.location-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let successBadge = card.querySelector('.success-badge');
            let details = card.querySelector('.details');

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

        securingTheEdge.forEach((card) => {
            let image = card.querySelector('.security-the-edge-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let time = card.querySelector('.time-p');
            let location = card.querySelector('.location-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let successBadge = card.querySelector('.success-badge');
            let details = card.querySelector('.details');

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

        dataStorytellingWithPython.forEach((card) => {
            let image = card.querySelector('.data-storytelling-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let time = card.querySelector('.time-p');
            let location = card.querySelector('.location-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let successBadge = card.querySelector('.success-badge');
            let details = card.querySelector('.details');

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

        figmaToFrontend.forEach((card) => {
            let image = card.querySelector('.figma-to-front-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let time = card.querySelector('.time-p');
            let location = card.querySelector('.location-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let successBadge = card.querySelector('.success-badge');
            let details = card.querySelector('.details');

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

        networkingFoundationsBootcamp.forEach((card) => {
            let image = card.querySelector('.network-foundation-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let time = card.querySelector('.time-p');
            let location = card.querySelector('.location-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let successBadge = card.querySelector('.success-badge');
            let details = card.querySelector('.details');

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

        buildARagStudyAssistant.forEach((card) => {
            let image = card.querySelector('.buil-a-RAG-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let time = card.querySelector('.time-p');
            let location = card.querySelector('.location-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let successBadge = card.querySelector('.success-badge');
            let details = card.querySelector('.details');
            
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
        campusAppDesignChallenge.forEach((card) => {
            let image = card.querySelector('.campus-app-design-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let time = card.querySelector('.time-p');
            let location = card.querySelector('.location-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let successBadge = card.querySelector('.success-badge');
            let details = card.querySelector('.details');
            
            image.style.background = `url("${cardsContent.campusAppDesignChallenge.image}")`;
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
        
        cloudAndContainersSeminar.forEach((card) => {
            let image = card.querySelector('.cloud-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let time = card.querySelector('.time-p');
            let location = card.querySelector('.location-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let successBadge = card.querySelector('.success-badge');
            let details = card.querySelector('.details');
            
            image.style.background = `url("${cardsContent.cloudAndContainersSeminar.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.cloudAndContainersSeminar.title;
            des.textContent = cardsContent.cloudAndContainersSeminar.des;
            date.textContent = cardsContent.cloudAndContainersSeminar.eventInfo.date;
            time.textContent = cardsContent.cloudAndContainersSeminar.eventInfo.time;
            location.textContent = cardsContent.cloudAndContainersSeminar.eventInfo.location;
            category.textContent = cardsContent.cloudAndContainersSeminar.eventInfo.category;
            neutBadge.textContent = cardsContent.cloudAndContainersSeminar.neutBadge;
            successBadge.textContent = cardsContent.cloudAndContainersSeminar.successBadge;
            details.textContent = cardsContent.cloudAndContainersSeminar.details;
        });
        
        nexusOrientationNight2026.forEach((card) => {
            let image = card.querySelector('.nexus-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let errBadge = card.querySelector('.err-badge');
            let information = card.querySelector('.information');
            let details = card.querySelector('.details');
            
            image.style.background = `url("${cardsContent.nexusOrientationNight2026.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.nexusOrientationNight2026.title;
            des.textContent = cardsContent.nexusOrientationNight2026.des;
            date.textContent = cardsContent.nexusOrientationNight2026.eventInfo.date;
            category.textContent = cardsContent.nexusOrientationNight2026.eventInfo.category;
            neutBadge.textContent = cardsContent.nexusOrientationNight2026.neutBadge;
            errBadge.textContent = cardsContent.nexusOrientationNight2026.errBadge;
            information.textContent = cardsContent.nexusOrientationNight2026.eventInformation;
            details.textContent = cardsContent.nexusOrientationNight2026.details;
        });
        
        gitAndGitHubPullRequest.forEach((card) => {
            let image = card.querySelector('.git-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let errBadge = card.querySelector('.err-badge');
            let information = card.querySelector('.information');
            let details = card.querySelector('.details');
            
            image.style.background = `url("${cardsContent.gitAndGitHubPullRequest.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.gitAndGitHubPullRequest.title;
            des.textContent = cardsContent.gitAndGitHubPullRequest.des;
            date.textContent = cardsContent.gitAndGitHubPullRequest.eventInfo.date;
            category.textContent = cardsContent.gitAndGitHubPullRequest.eventInfo.category;
            neutBadge.textContent = cardsContent.gitAndGitHubPullRequest.neutBadge;
            errBadge.textContent = cardsContent.nexusOrientationNight2026.errBadge;
            information.textContent = cardsContent.gitAndGitHubPullRequest.eventInformation;
            details.textContent = cardsContent.gitAndGitHubPullRequest.details;
        });
        
        campusHackDayAutumnEdition.forEach((card) => {
            let image = card.querySelector('.campusHack-img');
            let title = card.querySelector('h3');
            let des = card.querySelector('p');
            let date = card.querySelector('.date-p');
            let category = card.querySelector('.category-p');
            let neutBadge = card.querySelector('.neut-badge');
            let errBadge = card.querySelector('.err-badge');
            let information = card.querySelector('.information');
            let details = card.querySelector('.details');
            
            image.style.background = `url("${cardsContent.campusHackDayAutumnEdition.image}")`;
            image.style.backgroundRepeat = 'no-repeat';
            image.style.backgroundSize = 'cover';
            title.textContent = cardsContent.campusHackDayAutumnEdition.title;
            des.textContent = cardsContent.campusHackDayAutumnEdition.des;
            date.textContent = cardsContent.campusHackDayAutumnEdition.eventInfo.date;
            category.textContent = cardsContent.campusHackDayAutumnEdition.eventInfo.category;
            neutBadge.textContent = cardsContent.campusHackDayAutumnEdition.neutBadge;
            errBadge.textContent = cardsContent.nexusOrientationNight2026.errBadge;
            information.textContent = cardsContent.campusHackDayAutumnEdition.eventInformation;
            details.textContent = cardsContent.campusHackDayAutumnEdition.details;
        });
    }cardContent();

    eventsFilter()
});
