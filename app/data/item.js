

const productList = [
    {
        id : '1',
        title : 'ماشین حساب',
        price : "199",
        image : '/images/calc.jpg'
    },
    {
        id : '2',
        title : 'کیبورد',
        price : "499",
        image : '/images/keyboard.jpg'
    },
    {
        id : '3',
        title : 'لب تاپ',
        price : "9999",
        image : '/images/laptop.jpg'
    },
    {
        id : '4',
        title : 'دیسک تاپ',
        price : "7999",
        image : '/images/desktop.png'
    },
    {
        id : '5',
        title : 'هد فون',
        price : "999",
        image : '/images/headphone.png'
    },
    {
        id : '6',
        title : 'فلاش میموری',
        price : "399",
        image : '/images/flash.jpg'
    },
    {
        id : '7',
        title : 'ساعت دیواری',
        price : "799",
        image : '/images/clock.png'
    },
    {
        id : '8',
        title : 'ماوس',
        price : "199",
        image : '/images/mouse.jpg'
    }
]


const getProductData = (inputID) => {
    let productData = productList.find((item) => item.id === inputID);

    return productData;
}

export { productList , getProductData }