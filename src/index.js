import "./styles.css";
import { makeUpcomingPage } from "./upcoming.js";


const upcomingBtn = document.querySelector('.btn-upcoming');
upcomingBtn.addEventListener('click', () => {
    document.querySelector('#content').innerHTML = '';
    makeUpcomingPage();
});
