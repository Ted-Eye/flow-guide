const wallet = 
	[JSON.parse(localStorage.getItem("myWallet")) || 
	{
      id: 1,
      title: "Nkap wallet",
      balance: 0,
      monthlyWithdrawLimit: 0,
      minBalance: 0
    }
]
    

console.log("Hello World")


localStorage.setItem(
	"updatedWallet", JSON.stringify(wallet)
	)
	
const newWallet = 
JSON.parse(localStorage.getItem("updatedWallet"))

console.log(newWallet)