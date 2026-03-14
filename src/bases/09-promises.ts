const myPromise = new Promise<number>((resolve, reject) => {
    setTimeout(() => {
        //!Yo quiero mi dinero !!
        // resolve(100);
        reject('Mi amigo se perdió');
    }, 2000); //2 seg
});

myPromise
    .then((myMoney) => {
            console.log(`Tengo mi dinero ${myMoney}`);
        })
    .catch((reason) => {
        console.log(reason);

    })
    .finally(()=>{
        console.log('Pues a seguir con mi vida');
        
    })