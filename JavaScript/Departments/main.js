import { software, AI,  cyber, network, UI,dataSC} from "./data.js";

document.addEventListener("DOMContentLoaded", () => {
    //menu
    let menuIcon = document.querySelector('.menu');
    let menu = document.querySelector('.menu-nav')

    menuIcon.addEventListener('focusin', () => {
        menu.style.display = 'flex'
    });
    menuIcon.addEventListener('blur', () => {
        setTimeout(() => {
        menu.style.display = 'none'
        }, 150);
    });

    //hidden content
    //software
    let swHidden = document.querySelector('#software');
    let swBadges = document.querySelectorAll('.sf-badge');
    
    swBadges.forEach((swBadge) => {
        swBadge.addEventListener('focusin', ()=> {
            SW_Data(swBadge);
            swHidden.style.display = 'block';
        });
    });

    //AI
    let aiHidden = document.querySelector('#AI');
    let aiBadges = document.querySelectorAll('.ai-badge');

    aiBadges.forEach((aiBadge) => {
        aiBadge.addEventListener('focusin', () => {
            AI_Data(aiBadge)
            aiHidden.style.display = 'block';
        });
    });

    //cyber security
    let csHidden = document.querySelector('#cyber');
    let csBadges = document.querySelectorAll('.cs-badge');

    csBadges.forEach((csBadge) => {
        csBadge.addEventListener('focusin', () => {
            CS_Data(csBadge)
            csHidden.style.display = 'block';
        });
    });

    //data science
    let dsHidden = document.querySelector('#data');
    let dsBadges = document.querySelectorAll('.ds-badge');

    dsBadges.forEach((dsBadge) => {
        dsBadge.addEventListener('focusin', () => {
            DS_Data(dsBadge)
            dsHidden.style.display = 'block';
        });
    });

    //network
    let ntwHidden = document.querySelector('#network');
    let ntwBadges = document.querySelectorAll('.ntw-badge');

    ntwBadges.forEach((ntwBadge) => {
        ntwBadge.addEventListener('focusin', () => {
            NTW_Data(ntwBadge)
            ntwHidden.style.display = 'block';
        });
    });

    //UI/UX design
    let uiHidden = document.querySelector('#UI');
    let uiBadges = document.querySelectorAll('.ui-badge');

    uiBadges.forEach((uiBadge) => {
        uiBadge.addEventListener('focusin', () => {
            UI_Data(uiBadge)
            uiHidden.style.display = 'block';
        });
    });

    // constructing sata
    function SW_Data(badge){
        let title= document.querySelector('.sf-field-title');
        let p = document.querySelector('.sf-field-pa');
        //badges
        let f_badge = document.querySelector(':nth-child(1 of .sf-field-badge)');
        let s_badge = document.querySelector(':nth-child(2 of .sf-field-badge)');
        let th_badge = document.querySelector(':nth-child(3 of .sf-field-badge)');
        //goals
        let f_goal = document.querySelector(':nth-child(1 of .sf-goal)');
        let s_goal = document.querySelector(':nth-child(2 of .sf-goal)');
        let th_goal = document.querySelector(':nth-child(3 of .sf-goal)');
        //projects
        let f_project = document.querySelector(':nth-child(1 of .sf-project)');
        let s_project = document.querySelector(':nth-child(2 of .sf-project)');
        let th_project = document.querySelector(':nth-child(3 of .sf-project)');
        //tracks
        let f_track = document.querySelector(':nth-child(1 of .sf-track)');
        let s_track = document.querySelector(':nth-child(2 of .sf-track)');
        let th_track = document.querySelector(':nth-child(3 of .sf-track)');
        
        //web development field
        if(badge.id === 'f-sf-badge'){
            title.textContent = software.web.title; 
            p.textContent = software.web.description;

            f_badge.textContent = software.web.badges.f_badge;
            s_badge.textContent = software.web.badges.s_badge;
            th_badge.textContent = software.web.badges.th_badge;

            f_goal.textContent = software.web.gridCards.goals.f_goal;
            s_goal.textContent = software.web.gridCards.goals.s_goal;
            th_goal.textContent = software.web.gridCards.goals.th_goal;

            f_project.textContent = software.web.gridCards.projects.f_project;
            s_project.textContent = software.web.gridCards.projects.s_project;
            th_project.textContent = software.web.gridCards.projects.th_project;
            
            f_track.textContent = software.web.gridCards.tracks.f_track;
            s_track.textContent = software.web.gridCards.tracks.s_track;
            th_track.textContent = software.web.gridCards.tracks.th_track;
        }
        //mobile development field
        else if(badge.id === 's-sf-badge'){
            title.textContent = software.mobile.title; 
            p.textContent = software.mobile.description;

            f_badge.textContent = software.mobile.badges.f_badge;
            s_badge.textContent = software.mobile.badges.s_badge;
            th_badge.textContent = software.web.badges.th_badge;
            
            f_goal.textContent = software.mobile.gridCards.goals.f_goal;
            s_goal.textContent = software.mobile.gridCards.goals.s_goal;
            th_goal.textContent = software.mobile.gridCards.goals.th_goal;
            
            f_project.textContent = software.mobile.gridCards.projects.f_project;
            s_project.textContent = software.mobile.gridCards.projects.s_project;
            th_project.textContent = software.mobile.gridCards.projects.th_project;
            
            f_track.textContent = software.mobile.gridCards.tracks.f_track;
            s_track.textContent = software.mobile.gridCards.tracks.s_track;
            th_track.textContent = software.mobile.gridCards.tracks.th_track;
        }
        //software engineering field
        else if(badge.id === 'th-sf-badge'){
            title.textContent = software.softwareEng.title; 
            p.textContent = software.softwareEng.description;

            f_badge.textContent = software.softwareEng.badges.f_badge;
            s_badge.textContent = software.softwareEng.badges.s_badge;
            th_badge.textContent = software.softwareEng.badges.th_badge;
            
            f_goal.textContent = software.softwareEng.gridCards.goals.f_goal;
            s_goal.textContent = software.softwareEng.gridCards.goals.s_goal;
            th_goal.textContent = software.softwareEng.gridCards.goals.th_goal;
            
            f_project.textContent = software.softwareEng.gridCards.projects.f_project;
            s_project.textContent = software.softwareEng.gridCards.projects.s_project;
            th_project.textContent = software.softwareEng.gridCards.projects.th_project;
            
            f_track.textContent = software.softwareEng.gridCards.tracks.f_track;
            s_track.textContent = software.softwareEng.gridCards.tracks.s_track;
            th_track.textContent = software.softwareEng.gridCards.tracks.th_track;
        }
        // problem solving field
        else if(badge.id === 'fou-sf-badge'){
            title.textContent = software.problemSolving.title; 
            p.textContent = software.problemSolving.description;

            f_badge.textContent = software.problemSolving.badges.f_badge;
            s_badge.textContent = software.problemSolving.badges.s_badge;
            th_badge.textContent = software.problemSolving.badges.th_badge;
            
            f_goal.textContent = software.problemSolving.gridCards.goals.f_goal;
            s_goal.textContent = software.problemSolving.gridCards.goals.s_goal;
            th_goal.textContent = software.problemSolving.gridCards.goals.th_goal;
            
            f_project.textContent = software.problemSolving.gridCards.projects.f_project;
            s_project.textContent = software.problemSolving.gridCards.projects.s_project;
            th_project.textContent = software.problemSolving.gridCards.projects.th_project;
            
            f_track.textContent = software.problemSolving.gridCards.tracks.f_track;
            s_track.textContent = software.problemSolving.gridCards.tracks.s_track;
            th_track.textContent = software.problemSolving.gridCards.tracks.th_track;
        }

    }

    //AI
    function AI_Data(badge){
        let title= document.querySelector('.ai-field-title');
        let p = document.querySelector('.ai-field-pa');
        //badges
        let f_badge = document.querySelector(':nth-child(1 of .ai-field-badge)');
        let s_badge = document.querySelector(':nth-child(2 of .ai-field-badge)');
        let th_badge = document.querySelector(':nth-child(3 of .ai-field-badge)');
        //goals
        let f_goal = document.querySelector(':nth-child(1 of .ai-goal)');
        let s_goal = document.querySelector(':nth-child(2 of .ai-goal)');
        let th_goal = document.querySelector(':nth-child(3 of .ai-goal)');
        //projects
        let f_project = document.querySelector(':nth-child(1 of .ai-project)');
        let s_project = document.querySelector(':nth-child(2 of .ai-project)');
        let th_project = document.querySelector(':nth-child(3 of .ai-project)');
        //tracks
        let f_track = document.querySelector(':nth-child(1 of .ai-track)');
        let s_track = document.querySelector(':nth-child(2 of .ai-track)');
        let th_track = document.querySelector(':nth-child(3 of .ai-track)');
        
        //machine learning field
        if(badge.id === 'f-ai-badge'){
            title.textContent = AI.machLearning.title; 
            p.textContent = AI.machLearning.description;

            f_badge.textContent = AI.machLearning.badges.f_badge;
            s_badge.textContent = AI.machLearning.badges.s_badge;
            th_badge.textContent = AI.machLearning.badges.th_badge;

            f_goal.textContent = AI.machLearning.gridCards.goals.f_goal;
            s_goal.textContent = AI.machLearning.gridCards.goals.s_goal;
            th_goal.textContent = AI.machLearning.gridCards.goals.th_goal;

            f_project.textContent = AI.machLearning.gridCards.projects.f_project;
            s_project.textContent = AI.machLearning.gridCards.projects.s_project;
            th_project.textContent = AI.machLearning.gridCards.projects.th_project;
            
            f_track.textContent = AI.machLearning.gridCards.tracks.f_track;
            s_track.textContent = AI.machLearning.gridCards.tracks.s_track;
            th_track.textContent = AI.machLearning.gridCards.tracks.th_track;
        }
        //deep learning field
        else if(badge.id === 's-ai-badge'){
            title.textContent = AI.deepLearning.title; 
            p.textContent = AI.deepLearning.description;

            f_badge.textContent = AI.deepLearning.badges.f_badge;
            s_badge.textContent = AI.deepLearning.badges.s_badge;
            th_badge.textContent = AI.deepLearning.badges.th_badge;
            
            f_goal.textContent = AI.deepLearning.gridCards.goals.f_goal;
            s_goal.textContent = AI.deepLearning.gridCards.goals.s_goal;
            th_goal.textContent = AI.deepLearning.gridCards.goals.th_goal;
            
            f_project.textContent = AI.deepLearning.gridCards.projects.f_project;
            s_project.textContent = AI.deepLearning.gridCards.projects.s_project;
            th_project.textContent = AI.deepLearning.gridCards.projects.th_project;
            
            f_track.textContent = AI.deepLearning.gridCards.tracks.f_track;
            s_track.textContent = AI.deepLearning.gridCards.tracks.s_track;
            th_track.textContent = AI.deepLearning.gridCards.tracks.th_track;
        }
        //generative ai field
        else if(badge.id === 'th-ai-badge'){
            title.textContent = AI.genAI.title; 
            p.textContent = AI.genAI.description;

            f_badge.textContent = AI.genAI.badges.f_badge;
            s_badge.textContent = AI.genAI.badges.s_badge;
            th_badge.textContent = AI.genAI.badges.th_badge;
            
            f_goal.textContent = AI.genAI.gridCards.goals.f_goal;
            s_goal.textContent = AI.genAI.gridCards.goals.s_goal;
            th_goal.textContent = AI.genAI.gridCards.goals.th_goal;
            
            f_project.textContent = AI.genAI.gridCards.projects.f_project;
            s_project.textContent = AI.genAI.gridCards.projects.s_project;
            th_project.textContent = AI.genAI.gridCards.projects.th_project;
            
            f_track.textContent = AI.genAI.gridCards.tracks.f_track;
            s_track.textContent = AI.genAI.gridCards.tracks.s_track;
            th_track.textContent = AI.genAI.gridCards.tracks.th_track;
        }
        //natural language progress field
        else if(badge.id === 'fou-ai-badge'){
            title.textContent = AI.natLanProg.title; 
            p.textContent = AI.natLanProg.description;

            f_badge.textContent = AI.natLanProg.badges.f_badge;
            s_badge.textContent = AI.natLanProg.badges.s_badge;
            th_badge.textContent = AI.natLanProg.badges.th_badge;
            
            f_goal.textContent = AI.natLanProg.gridCards.goals.f_goal;
            s_goal.textContent = AI.natLanProg.gridCards.goals.s_goal;
            th_goal.textContent = AI.natLanProg.gridCards.goals.th_goal;
            
            f_project.textContent = AI.natLanProg.gridCards.projects.f_project;
            s_project.textContent = AI.natLanProg.gridCards.projects.s_project;
            th_project.textContent = AI.natLanProg.gridCards.projects.th_project;
            
            f_track.textContent = AI.natLanProg.gridCards.tracks.f_track;
            s_track.textContent = AI.natLanProg.gridCards.tracks.s_track;
            th_track.textContent = AI.natLanProg.gridCards.tracks.th_track;
        }
    }

    //Cyber Swcurity
    function CS_Data(badge){
        let title= document.querySelector('.cs-field-title');
        let p = document.querySelector('.cs-field-pa');
        //badges
        let f_badge = document.querySelector(':nth-child(1 of .cs-field-badge)');
        let s_badge = document.querySelector(':nth-child(2 of .cs-field-badge)');
        let th_badge = document.querySelector(':nth-child(3 of .cs-field-badge)');
        //goals
        let f_goal = document.querySelector(':nth-child(1 of .cs-goal)');
        let s_goal = document.querySelector(':nth-child(2 of .cs-goal)');
        let th_goal = document.querySelector(':nth-child(3 of .cs-goal)');
        //projects
        let f_project = document.querySelector(':nth-child(1 of .cs-project)');
        let s_project = document.querySelector(':nth-child(2 of .cs-project)');
        let th_project = document.querySelector(':nth-child(3 of .cs-project)');
        //tracks
        let f_track = document.querySelector(':nth-child(1 of .cs-track)');
        let s_track = document.querySelector(':nth-child(2 of .cs-track)');
        let th_track = document.querySelector(':nth-child(3 of .cs-track)');
        
        //network security field
        if(badge.id === 'f-cs-badge'){
            title.textContent = cyber.netSec.title; 
            p.textContent = cyber.netSec.description;

            f_badge.textContent = cyber.netSec.badges.f_badge;
            s_badge.textContent = cyber.netSec.badges.s_badge;
            th_badge.textContent = cyber.netSec.badges.th_badge;

            f_goal.textContent = cyber.netSec.gridCards.goals.f_goal;
            s_goal.textContent = cyber.netSec.gridCards.goals.s_goal;
            th_goal.textContent = cyber.netSec.gridCards.goals.th_goal;

            f_project.textContent = cyber.netSec.gridCards.projects.f_project;
            s_project.textContent = cyber.netSec.gridCards.projects.s_project;
            th_project.textContent = cyber.netSec.gridCards.projects.th_project;
            
            f_track.textContent = cyber.netSec.gridCards.tracks.f_track;
            s_track.textContent = cyber.netSec.gridCards.tracks.s_track;
            th_track.textContent = cyber.netSec.gridCards.tracks.th_track;
        }
        //ethical hacking field
        else if(badge.id === 's-cs-badge'){
            title.textContent = cyber.ethHack.title; 
            p.textContent = cyber.ethHack.description;

            f_badge.textContent = cyber.ethHack.badges.f_badge;
            s_badge.textContent = cyber.ethHack.badges.s_badge;
            th_badge.textContent = cyber.ethHack.badges.th_badge;
            
            f_goal.textContent = cyber.ethHack.gridCards.goals.f_goal;
            s_goal.textContent = cyber.ethHack.gridCards.goals.s_goal;
            th_goal.textContent = cyber.ethHack.gridCards.goals.th_goal;
            
            f_project.textContent = cyber.ethHack.gridCards.projects.f_project;
            s_project.textContent = cyber.ethHack.gridCards.projects.s_project;
            th_project.textContent = cyber.ethHack.gridCards.projects.th_project;
            
            f_track.textContent = cyber.ethHack.gridCards.tracks.f_track;
            s_track.textContent = cyber.ethHack.gridCards.tracks.s_track;
            th_track.textContent = cyber.ethHack.gridCards.tracks.th_track;
        }
        //digital forensics field
        else if(badge.id === 'th-cs-badge'){
            title.textContent = cyber.digForen.title; 
            p.textContent = cyber.digForen.description;

            f_badge.textContent = cyber.digForen.badges.f_badge;
            s_badge.textContent = cyber.digForen.badges.s_badge;
            th_badge.textContent = cyber.digForen.badges.th_badge;
            
            f_goal.textContent = cyber.digForen.gridCards.goals.f_goal;
            s_goal.textContent = cyber.digForen.gridCards.goals.s_goal;
            th_goal.textContent = cyber.digForen.gridCards.goals.th_goal;
            
            f_project.textContent = cyber.digForen.gridCards.projects.f_project;
            s_project.textContent = cyber.digForen.gridCards.projects.s_project;
            th_project.textContent = cyber.digForen.gridCards.projects.th_project;
            
            f_track.textContent = cyber.digForen.gridCards.tracks.f_track;
            s_track.textContent = cyber.digForen.gridCards.tracks.s_track;
            th_track.textContent = cyber.digForen.gridCards.tracks.th_track;
        }
        //security awareness field
        else if(badge.id === 'fou-cs-badge'){
            title.textContent = cyber.secAware.title; 
            p.textContent = cyber.secAware.description;

            f_badge.textContent = cyber.secAware.badges.f_badge;
            s_badge.textContent = cyber.secAware.badges.s_badge;
            th_badge.textContent = cyber.secAware.badges.th_badge;
            
            f_goal.textContent = cyber.secAware.gridCards.goals.f_goal;
            s_goal.textContent = cyber.secAware.gridCards.goals.s_goal;
            th_goal.textContent = cyber.secAware.gridCards.goals.th_goal;
            
            f_project.textContent = cyber.secAware.gridCards.projects.f_project;
            s_project.textContent = cyber.secAware.gridCards.projects.s_project;
            th_project.textContent = cyber.secAware.gridCards.projects.th_project;
            
            f_track.textContent = cyber.secAware.gridCards.tracks.f_track;
            s_track.textContent = cyber.secAware.gridCards.tracks.s_track;
            th_track.textContent = cyber.secAware.gridCards.tracks.th_track;
        }
    }

    //Data Science
    function DS_Data(badge){
        let title= document.querySelector('.ds-field-title');
        let p = document.querySelector('.ds-field-pa');
        //badges
        let f_badge = document.querySelector(':nth-child(1 of .ds-field-badge)');
        let s_badge = document.querySelector(':nth-child(2 of .ds-field-badge)');
        let th_badge = document.querySelector(':nth-child(3 of .ds-field-badge)');
        //goals
        let f_goal = document.querySelector(':nth-child(1 of .ds-goal)');
        let s_goal = document.querySelector(':nth-child(2 of .ds-goal)');
        let th_goal = document.querySelector(':nth-child(3 of .ds-goal)');
        //projects
        let f_project = document.querySelector(':nth-child(1 of .ds-project)');
        let s_project = document.querySelector(':nth-child(2 of .ds-project)');
        let th_project = document.querySelector(':nth-child(3 of .ds-project)');
        //tracks
        let f_track = document.querySelector(':nth-child(1 of .ds-track)');
        let s_track = document.querySelector(':nth-child(2 of .ds-track)');
        let th_track = document.querySelector(':nth-child(3 of .ds-track)');
        
        //data analysis field
        if(badge.id === 'f-ds-badge'){
            title.textContent = dataSC.dataAn.title; 
            p.textContent = dataSC.dataAn.description;

            f_badge.textContent = dataSC.dataAn.badges.f_badge;
            s_badge.textContent = dataSC.dataAn.badges.s_badge;
            th_badge.textContent = dataSC.dataAn.badges.th_badge;

            f_goal.textContent = dataSC.dataAn.gridCards.goals.f_goal;
            s_goal.textContent = dataSC.dataAn.gridCards.goals.s_goal;
            th_goal.textContent = dataSC.dataAn.gridCards.goals.th_goal;

            f_project.textContent = dataSC.dataAn.gridCards.projects.f_project;
            s_project.textContent = dataSC.dataAn.gridCards.projects.s_project;
            th_project.textContent = dataSC.dataAn.gridCards.projects.th_project;
            
            f_track.textContent = dataSC.dataAn.gridCards.tracks.f_track;
            s_track.textContent = dataSC.dataAn.gridCards.tracks.s_track;
            th_track.textContent = dataSC.dataAn.gridCards.tracks.th_track;
        }
        //data visualization field
        else if(badge.id === 's-ds-badge'){
            title.textContent = dataSC.dataVis.title; 
            p.textContent = dataSC.dataVis.description;

            f_badge.textContent = dataSC.dataVis.badges.f_badge;
            s_badge.textContent = dataSC.dataVis.badges.s_badge;
            th_badge.textContent = dataSC.dataVis.badges.th_badge;
            
            f_goal.textContent = dataSC.dataVis.gridCards.goals.f_goal;
            s_goal.textContent = dataSC.dataVis.gridCards.goals.s_goal;
            th_goal.textContent = dataSC.dataVis.gridCards.goals.th_goal;
            
            f_project.textContent = dataSC.dataVis.gridCards.projects.f_project;
            s_project.textContent = dataSC.dataVis.gridCards.projects.s_project;
            th_project.textContent = dataSC.dataVis.gridCards.projects.th_project;
            
            f_track.textContent = dataSC.dataVis.gridCards.tracks.f_track;
            s_track.textContent = dataSC.dataVis.gridCards.tracks.s_track;
            th_track.textContent = dataSC.dataVis.gridCards.tracks.th_track;
        }
        //statistical learning field
        else if(badge.id === 'th-ds-badge'){
            title.textContent = dataSC.statLearning.title; 
            p.textContent = dataSC.statLearning.description;

            f_badge.textContent = dataSC.statLearning.badges.f_badge;
            s_badge.textContent = dataSC.statLearning.badges.s_badge;
            th_badge.textContent = dataSC.statLearning.badges.th_badge;
            
            f_goal.textContent = dataSC.statLearning.gridCards.goals.f_goal;
            s_goal.textContent = dataSC.statLearning.gridCards.goals.s_goal;
            th_goal.textContent = dataSC.statLearning.gridCards.goals.th_goal;
            
            f_project.textContent = dataSC.statLearning.gridCards.projects.f_project;
            s_project.textContent = dataSC.statLearning.gridCards.projects.s_project;
            th_project.textContent = dataSC.statLearning.gridCards.projects.th_project;
            
            f_track.textContent = dataSC.statLearning.gridCards.tracks.f_track;
            s_track.textContent = dataSC.statLearning.gridCards.tracks.s_track;
            th_track.textContent = dataSC.statLearning.gridCards.tracks.th_track;
        }
        //big data field
        else if(badge.id === 'fou-ds-badge'){
            title.textContent = dataSC.bigData.title; 
            p.textContent = dataSC.bigData.description;

            f_badge.textContent = dataSC.bigData.badges.f_badge;
            s_badge.textContent = dataSC.bigData.badges.s_badge;
            th_badge.textContent = dataSC.bigData.badges.th_badge;
            
            f_goal.textContent = dataSC.bigData.gridCards.goals.f_goal;
            s_goal.textContent = dataSC.bigData.gridCards.goals.s_goal;
            th_goal.textContent = dataSC.bigData.gridCards.goals.th_goal;
            
            f_project.textContent = dataSC.bigData.gridCards.projects.f_project;
            s_project.textContent = dataSC.bigData.gridCards.projects.s_project;
            th_project.textContent = dataSC.bigData.gridCards.projects.th_project;
            
            f_track.textContent = dataSC.bigData.gridCards.tracks.f_track;
            s_track.textContent = dataSC.bigData.gridCards.tracks.s_track;
            th_track.textContent = dataSC.bigData.gridCards.tracks.th_track;
        }
    }

    //network
    function NTW_Data(badge){
        let title= document.querySelector('.ntw-field-title');
        let p = document.querySelector('.ntw-field-pa');
        //badges
        let f_badge = document.querySelector(':nth-child(1 of .ntw-field-badge)');
        let s_badge = document.querySelector(':nth-child(2 of .ntw-field-badge)');
        let th_badge = document.querySelector(':nth-child(3 of .ntw-field-badge)');
        //goals
        let f_goal = document.querySelector(':nth-child(1 of .ntw-goal)');
        let s_goal = document.querySelector(':nth-child(2 of .ntw-goal)');
        let th_goal = document.querySelector(':nth-child(3 of .ntw-goal)');
        //projects
        let f_project = document.querySelector(':nth-child(1 of .ntw-project)');
        let s_project = document.querySelector(':nth-child(2 of .ntw-project)');
        let th_project = document.querySelector(':nth-child(3 of .ntw-project)');
        //tracks
        let f_track = document.querySelector(':nth-child(1 of .ntw-track)');
        let s_track = document.querySelector(':nth-child(2 of .ntw-track)');
        let th_track = document.querySelector(':nth-child(3 of .ntw-track)');
        
        //computer network field
        if(badge.id === 'f-ntw-badge'){
            title.textContent = network.compNet.title; 
            p.textContent = network.compNet.description;

            f_badge.textContent = network.compNet.badges.f_badge;
            s_badge.textContent = network.compNet.badges.s_badge;
            th_badge.textContent = network.compNet.badges.th_badge;
            
            f_goal.textContent = network.compNet.gridCards.goals.f_goal;
            s_goal.textContent = network.compNet.gridCards.goals.s_goal;
            th_goal.textContent = network.compNet.gridCards.goals.th_goal;
            
            f_project.textContent = network.compNet.gridCards.projects.f_project;
            s_project.textContent = network.compNet.gridCards.projects.s_project;
            th_project.textContent = network.compNet.gridCards.projects.th_project;
            
            f_track.textContent = network.compNet.gridCards.tracks.f_track;
            s_track.textContent = network.compNet.gridCards.tracks.s_track;
            th_track.textContent = network.compNet.gridCards.tracks.th_track;
        }
        //cloud computing field
        else if(badge.id === 's-ntw-badge'){
            title.textContent = network.cloudComp.title; 
            p.textContent = network.cloudComp.description;

            f_badge.textContent = network.cloudComp.badges.f_badge;
            s_badge.textContent = network.cloudComp.badges.s_badge;
            th_badge.textContent = network.cloudComp.badges.th_badge;
            
            f_goal.textContent = network.cloudComp.gridCards.goals.f_goal;
            s_goal.textContent = network.cloudComp.gridCards.goals.s_goal;
            th_goal.textContent = network.cloudComp.gridCards.goals.th_goal;
            
            f_project.textContent = network.cloudComp.gridCards.projects.f_project;
            s_project.textContent = network.cloudComp.gridCards.projects.s_project;
            th_project.textContent = network.cloudComp.gridCards.projects.th_project;
            
            f_track.textContent = network.cloudComp.gridCards.tracks.f_track;
            s_track.textContent = network.cloudComp.gridCards.tracks.s_track;
            th_track.textContent = network.cloudComp.gridCards.tracks.th_track;
        }
        //system administration field
        else if(badge.id === 'th-ntw-badge'){
            title.textContent =  network.sysAdmin.title; 
            p.textContent = network.sysAdmin.description;

            f_badge.textContent = network.sysAdmin.badges.f_badge;
            s_badge.textContent = network.sysAdmin.badges.s_badge;
            th_badge.textContent = network.sysAdmin.badges.th_badge;
            
            f_goal.textContent = network.sysAdmin.gridCards.goals.f_goal;
            s_goal.textContent = network.sysAdmin.gridCards.goals.s_goal;
            th_goal.textContent = network.sysAdmin.gridCards.goals.th_goal;
            
            f_project.textContent = network.sysAdmin.gridCards.projects.f_project;
            s_project.textContent = network.sysAdmin.gridCards.projects.s_project;
            th_project.textContent = network.sysAdmin.gridCards.projects.th_project;
            
            f_track.textContent = network.sysAdmin.gridCards.tracks.f_track;
            s_track.textContent = network.sysAdmin.gridCards.tracks.s_track;
            th_track.textContent = network.sysAdmin.gridCards.tracks.th_track;
        }
        //network configuration field
        else if(badge.id === 'fou-ntw-badge'){
            title.textContent = network.netConfig.title; 
            p.textContent = network.netConfig.description;

            f_badge.textContent = network.netConfig.badges.f_badge;
            s_badge.textContent = network.netConfig.badges.s_badge;
            th_badge.textContent = network.netConfig.badges.th_badge;
            
            f_goal.textContent = network.netConfig.gridCards.goals.f_goal;
            s_goal.textContent = network.netConfig.gridCards.goals.s_goal;
            th_goal.textContent = network.netConfig.gridCards.goals.th_goal;
            
            f_project.textContent = network.netConfig.gridCards.projects.f_project;
            s_project.textContent = network.netConfig.gridCards.projects.s_project;
            th_project.textContent = network.netConfig.gridCards.projects.th_project;
            
            f_track.textContent = network.netConfig.gridCards.tracks.f_track;
            s_track.textContent = network.netConfig.gridCards.tracks.s_track;
            th_track.textContent = network.netConfig.gridCards.tracks.th_track;
        }
    }

    //ui/ux design
    function UI_Data(badge){
        let title= document.querySelector('.ui-field-title');
        let p = document.querySelector('.ui-field-pa');
        //badges
        let f_badge = document.querySelector(':nth-child(1 of .ui-field-badge)');
        let s_badge = document.querySelector(':nth-child(2 of .ui-field-badge)');
        let th_badge = document.querySelector(':nth-child(3 of .ui-field-badge)');
        //goals
        let f_goal = document.querySelector(':nth-child(1 of .ui-goal)');
        let s_goal = document.querySelector(':nth-child(2 of .ui-goal)');
        let th_goal = document.querySelector(':nth-child(3 of .ui-goal)');
        //projects
        let f_project = document.querySelector(':nth-child(1 of .ui-project)');
        let s_project = document.querySelector(':nth-child(2 of .ui-project)');
        let th_project = document.querySelector(':nth-child(3 of .ui-project)');
        //tracks
        let f_track = document.querySelector(':nth-child(1 of .ui-track)');
        let s_track = document.querySelector(':nth-child(2 of .ui-track)');
        let th_track = document.querySelector(':nth-child(3 of .ui-track)');
        
        //user interface design field
        if(badge.id === 'f-ui-badge'){
            title.textContent = UI.uiDes.title; 
            p.textContent = UI.uiDes.description;

            f_badge.textContent = UI.uiDes.badges.f_badge;
            s_badge.textContent = UI.uiDes.badges.s_badge;
            th_badge.textContent = UI.uiDes.badges.th_badge;
            
            f_goal.textContent = UI.uiDes.gridCards.goals.f_goal;
            s_goal.textContent = UI.uiDes.gridCards.goals.s_goal;
            th_goal.textContent = UI.uiDes.gridCards.goals.th_goal;
            
            f_project.textContent = UI.uiDes.gridCards.projects.f_project;
            s_project.textContent = UI.uiDes.gridCards.projects.s_project;
            th_project.textContent = UI.uiDes.gridCards.projects.th_project;
            
            f_track.textContent = UI.uiDes.gridCards.tracks.f_track;
            s_track.textContent = UI.uiDes.gridCards.tracks.s_track;
            th_track.textContent = UI.uiDes.gridCards.tracks.th_track;
        }
        //user experience
        else if(badge.id === 's-ui-badge'){
            title.textContent = UI.ux.title; 
            p.textContent = UI.ux.description;

            f_badge.textContent = UI.ux.badges.f_badge;
            s_badge.textContent = UI.ux.badges.s_badge;
            th_badge.textContent = UI.ux.badges.th_badge;
            
            f_goal.textContent = UI.ux.gridCards.goals.f_goal;
            s_goal.textContent = UI.ux.gridCards.goals.s_goal;
            th_goal.textContent = UI.ux.gridCards.goals.th_goal;
            
            f_project.textContent = UI.ux.gridCards.projects.f_project;
            s_project.textContent = UI.ux.gridCards.projects.s_project;
            th_project.textContent = UI.ux.gridCards.projects.th_project;
            
            f_track.textContent = UI.ux.gridCards.tracks.f_track;
            s_track.textContent = UI.ux.gridCards.tracks.s_track;
            th_track.textContent = UI.ux.gridCards.tracks.th_track;
        }
        //prototyping field
        else if(badge.id === 'th-ui-badge'){
            title.textContent =  UI.proto.title; 
            p.textContent = UI.proto.description;

            f_badge.textContent = UI.proto.badges.f_badge;
            s_badge.textContent = UI.proto.badges.s_badge;
            th_badge.textContent = UI.proto.badges.th_badge;
            
            f_goal.textContent = UI.proto.gridCards.goals.f_goal;
            s_goal.textContent = UI.proto.gridCards.goals.s_goal;
            th_goal.textContent = UI.proto.gridCards.goals.th_goal;
            
            f_project.textContent = UI.proto.gridCards.projects.f_project;
            s_project.textContent = UI.proto.gridCards.projects.s_project;
            th_project.textContent = UI.proto.gridCards.projects.th_project;
            
            f_track.textContent = UI.proto.gridCards.tracks.f_track;
            s_track.textContent = UI.proto.gridCards.tracks.s_track;
            th_track.textContent = UI.proto.gridCards.tracks.th_track;
        }
        //Design system field
        else if(badge.id === 'fou-ui-badge'){
            title.textContent = UI.desSys.title; 
            p.textContent = UI.desSys.description;

            f_badge.textContent = UI.desSys.badges.f_badge;
            s_badge.textContent = UI.desSys.badges.s_badge;
            th_badge.textContent = UI.desSys.badges.th_badge;
            
            f_goal.textContent = UI.desSys.gridCards.goals.f_goal;
            s_goal.textContent = UI.desSys.gridCards.goals.s_goal;
            th_goal.textContent = UI.desSys.gridCards.goals.th_goal;
            
            f_project.textContent = UI.desSys.gridCards.projects.f_project;
            s_project.textContent = UI.desSys.gridCards.projects.s_project;
            th_project.textContent = UI.desSys.gridCards.projects.th_project;
            
            f_track.textContent = UI.desSys.gridCards.tracks.f_track;
            s_track.textContent = UI.desSys.gridCards.tracks.s_track;
            th_track.textContent = UI.desSys.gridCards.tracks.th_track;
        }
    }
});
