const burgerBtn = document.querySelector('.line-container');
const overlayMenu = document.querySelector('.overlay');
const closeBtn = document.querySelector('.close');



burgerBtn.addEventListener('click', () => {
    overlayMenu.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    overlayMenu.classList.remove('active');
});


const dataAraay = [
    {
        userId: 1,
        userName: 'სახელი 1',
        userLastName: 'გვარი 1',
        userImage: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        userAge: 20,
        userAddresses: [
            'address 1',
            'address 2',
            'address 3'
        ]
    },
    {
        userId: 2,
        userName: 'სახელი 2',
        userLastName: 'გვარი 2',
        userImage: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        userAge: 30,
        userAddresses: [
            'address 1',
            'address 2',
            'address 3'
        ]
    },
    {
        userId: 3,
        userName: 'სახელი 3',
        userLastName: 'გვარი 3',
        userImage: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        userAge: 35,
        userAddresses: [
            'address 1',
            'address 2',
            'address 3'
        ]
    },
    {
        userId: 4,
        userName: 'სახელი 4',
        userLastName: 'გვარი 4',
        userImage: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        userAge: 29,
        userAddresses: [
            'address 1',
            'address 2',
            'address 3'
        ]
    },
    {
        userId: 5,
        userName: 'სახელი 5',
        userLastName: 'გვარი 5',
        userImage: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        userAge: 49,
        userAddresses: [
            'address 1',
            'address 2',
            'address 3'
        ]
    },
    {
        userId: 6,
        userName: 'სახელი 6',
        userLastName: 'გვარი 6',
        userImage: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        userAge: 31,
        userAddresses: [
            'address 1',
            'address 2',
            'address 3'
        ]
    },
    {
        userId: 7,
        userName: 'სახელი 7',
        userLastName: 'გვარი 7',
        userImage: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        userAge: 31,
        userAddresses: [
            'address 1',
            'address 2',
            'address 3'
        ]
    },
     {
        userId: 8,
        userName: 'სახელი 8',
        userLastName: 'გვარი 8',
        userImage: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        userAge: 31,
        userAddresses: [
            'address 1',
            'address 2',
            'address 3'
        ]
    },
]


// {
//     userId: 1,
//         userName: 'სახელი 1',
//             userLastName: 'გვარი 1',
//                 userImage: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
//                     userAge: 20,
//                         userAddresses: [
//                             'address 1',
//                             'address 2',
//                             'address 3'
//                         ]
// },

const usersList = document.querySelector('.users-list')

for(let i = 0; i < dataAraay.length; i++) {
    const userCard = document.createElement('article')
    const userImage = document.createElement('img')
    userImage.src = dataAraay[i].userImage
    userImage.alt = dataAraay[i].userName
    const userName=document.createElement("h2")
    userName.textContent=dataAraay[i].userName + " " + dataAraay[i].userLastName
    const userAge = document.createElement("p")
    userAge.textContent = "ასაკი : " + dataAraay[i].userAge + " წლის"

    userCard.append(userImage,userName,userAge)
    usersList.append(userCard)
}
