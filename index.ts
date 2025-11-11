// let userName: string = 'shuvo'

// let userId = 123

// let isAdmin : boolean = false
// isAdmin = true
// let x:any = undefined;

// let bazarList : string[] = ['eggs', 'milk', 'sugar']

// bazarList.push()

// let mixedArr: (string | number)[] = ['eggs', 12, 'milk', 1, 'sugar', 2]

// mixedArr.push('koi re')

// const user : {
//     readonly organization: string
//     firstName: string,
//     middleNam?: string,
//     lastName: string,
//     isMarried: boolean
// }= {
//     organization: 'Programming Hero',
//     firstName: 'Shuvo',
//     middleNam: 'Abedin', 
//     lastName: 'Chakrabrati',
//     isMarried: true
// }

// user.organization = "hello"

// function in typescript

// function add(num1: number, num2: string){
//     return num1 + num2;
// }

// add(2, "2")


// const addArrow = (num1: number, num2: number):number => num1 +num2;

// addArrow(2, 2);

// const poorUser = {
//     name: "mezba",
//     balance: 0,
//     addBalance(value: number): number{
//        const totalBalance = this.balance + value;
//        return totalBalance;

//     }
// }

// poorUser.addBalance(10000)
// const arr: number[] = [1,2,6]

// const sqrArray = arr.map((elem: number): number=>elem*elem)


// const friends = ["Rahim", "Karim"]
// const schoolFriends = ["pintu", "chintu", "bulbul"]

// const collegeFriends = ["Mr. Smart", "Mr very very smart"];

// friends.push(...schoolFriends)
// friends.push(...collegeFriends)

// const user = {name: 'mezba', phone: "01700990"};

// const otherInfo = {hobby: "outing", favouriteColor: "Black"}

// const userInfo = {...user, ...otherInfo}

// console.log(userInfo);

// rest operator 

// const sendInvite = (friends1: string, friends2: string, friends3: string)=>{
//     console.log(`Sent Invitation ${friends1}`)
//     console.log(`Sent Invitation ${friends2}`)
//     console.log(`Sent Invitation ${friends3}`)
// }

// sendInvite("pintu", "rasel", "santo")
// 

// const sendInvite = (...friends: string[])=>{
//     friends.forEach((friend: string)=>console.log(`Send Invitation to ${friend}`)})
// }

// sendInvite("pintu", "rasel", "santo")

// Destructuring

// const user = {
//     id: 123,
//     name: {
//         firstName: "Shuvo",
//         middleName: "kumar",
//         lastName: "Chakrabrati"
//     },
//     gender: "male",
//     favouriteColor: "black",
// }

// const myFavouriteColor = user.

// const {favouriteColor,
//     name: {middleName: myMiddleName},
// }= user;

// console.log(myMiddleName)

// const friends = ["karim", "Rahim", "Mahim"]

// const [, myBestFriend, ] = friends;

// // const myBestFriend = friends[1];
// console.log(myBestFriend)


// Type alias

// const user1:{
//     id: number,
//     name: {
//         firstName: string;
//         lastName: string
//     },
//     gender: "male" | "female",
//     contactNumber: string,
//     address: {
//         division: string,
//         city: string
//     }
// } = {
//     id: 123,
//     name: {
//         firstName: "Mr. ",
//         lastName: "X"
//     },
//     gender: "male",
//     contactNumber: '21312',
//     address: {
//         division: "Khulna",
//         city: "Jhenaidah"
//     }
// }

// type User = {
//     id: number,
//     name: {
//         firstName: string;
//         lastName: string
//     },
//     gender: "male" | "female",
//     contactNumber: string,
//     address: {
//         division: string,
//         city: string
//     }
// }
// const user2: User= {
//     id: 123,
//     name: {
//         firstName: "Misses. ",
//         lastName: "Y"
//     },
//     gender: "female",
//     contactNumber: '21312',
//     address: {
//         division: "Khulna",
//         city: "Jhenaidah"
//     }
// }

// type AddFunc = (num1: number, num2: number)=> number

// const add: AddFunc = (num1, num2) => num1 + num2

// Unior

// type UserRole = 'admin' | 'user' | 'guest'

// const getDashboard = (role: UserRole)=>{
//     if(role === 'admin'){
        
//     }
// }
