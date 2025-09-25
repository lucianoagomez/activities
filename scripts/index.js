class Activity {
    constructor(id, title, description, imgUrl) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.imgUrl = imgUrl;
    }
}

class Repository {
    constructor () {
        this.activities = [];
        this.id = 0;
    }

    getAllActivities() {
        return this.activities;
    }

    createActivity ({ title, description, imgUrl }) {
        this.id++;
        const newActivity = new Activity(this.id, title, description, imgUrl);
        this.activities.push(newActivity);
    }

    deleteActivity(id) {
        this.activities = this.activities.filter((activity) => activity.id != id);
    }
}

const repository = new Repository();

const handleDelete = (id) => {
    repository.deleteActivity(id);
    addToDom();
};

const activityToElement = ({ id, title, description, imgUrl }) => {
    const cardTitle = document.createElement("h3");
    const cardDescription = document.createElement("p");
    const cardImg = document.createElement("img");
    const cardContainer = document.createElement("div");

    cardTitle.innerText = title;
    cardDescription.innerText = description;
    cardImg.src = imgUrl;

    cardContainer.classList.add("container-activity-card");

    const cardButton = document.createElement("button");
    cardButton.textContent = "Eliminar Actividad";
    cardButton.addEventListener("click", () => handleDelete(id));

    cardContainer.append(cardTitle, cardDescription, cardImg, cardButton);
    
    return cardContainer;
};

const addToDom = () => {
    const misActividadesContainer = document.getElementById("misActividadesContainer");

    misActividadesContainer.innerHTML = "";

    const allActivities = repository.getAllActivities();

    if (!allActivities.length) {
        misActividadesContainer.innerText = "No hay actividades disponibles";
        return;
    };

    const allElements = allActivities.map(activityToElement);

    allElements.forEach((element) => misActividadesContainer.appendChild(element));
};

const actividadesForm = document.getElementById("actividadesForm");

const handleSubmit = (event) => {
    event.preventDefault();

const title = document.getElementById("activityTitle").value;
const description = document.getElementById("activityDescription").value;
const imgUrl = document.getElementById("activityImg").value;

if (!activityTitle || !activityDescription || !activityDescription) {
return alert("Hay datos incompletos");
}

repository.createActivity({
    title, description, imgUrl
})

addToDom();

actividadesForm.reset();
};



actividadesForm.addEventListener("submit", handleSubmit);