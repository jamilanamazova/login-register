// Gecis butonlari
const toRegister=document.getElementById("toRegister")
const toLogin=document.getElementById("toLogin")
// giris ve kayit formu
const login=document.getElementById("login")
const register=document.getElementById("register")
// Form elemanlarini temsil edir
const registerForm=document.getElementById("registerForm")
const loginForm=document.getElementById("loginForm")
// ana sehife ucun
const home=document.getElementById("home")

const cloudinaryUrl='https://api.cloudinary.comv1_1/dmvihiyoi/image/upload';
const usersApiUrl='https://67966d4bbedc5d43a6c53a86.mockapi.io/users';
const htmlCode=`
        <h1>
            Welcome My ToDo site
        </h1>
`
toRegister.addEventListener("click",(e)=>{
    // preventDefault
    // Bir form gönderilirken sayfanın yenilenmesini engellemek.
    // Bir linke tıklandığında varsayılan olarak başka bir sayfaya yönlendirilmesini durdurmak.
    e.preventDefault();
    register.classList.remove("hidden");
    login.classList.add("hidden");
})
const getLoginFuncCB=(e)=>{
    // Eğer e tanımlı değilse (undefined veya null ise), bir hata atmadan işlemi durdurur ve preventDefault çağrılmaz
    e?.preventDefault();
    register.classList.add("hidden");
    login.classList.remove("hidden");
}
toLogin.addEventListener("click",getLoginFuncCB)
registerForm.addEventListener("submit",async(e)=>{
    e.preventDefault();
    const newUser={
        fullname:e.target.fullname.value,
        username:e.target.username.value,
        email:e.target.email.value,
        password:e.target.password.value,
        avatar:e.target.avatar.files,
    }
    try {
        // Kullanıcının seçtiği ilk dosya alınıyor.
        const file=e.target.avatar.files[0];
        // Cloudinary'e yükleme ön ayarı olarak kullanılan bir sabit.
        const preset="ml_default"
        // Form verilerini oluşturmak için bir FormData nesnesi kullanılıyor.
        const formData=new FormData()
        formData.append("file",file);
        formData.append("upload_preset",preset);
        // Cloudinary'nin dosya yükleme API'sine bir POST isteği gönderiliyor.
        fetch(cloudinaryUrl,{
            method:"POST",
            // Yükleme için file ve preset bilgileri gönderiliyor.
            body:formData,
            //API'den gelen yanıt JSON formatına çevriliyor.
        }).then(res=>res.json())
            //Yüklenen dosyanın URL'si newUser.avatar alanına atanıyor.
            .then(data=>newUser.avatar=data.url)
            .finally(()=>{
                fetch(usersApiUrl,{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json",
                    },
                    //newUser nesnesi JSON formatına dönüştürülerek gönderiliyor.
                    body:JSON.stringify(newUser),
                }).then(()=>{
                    alert("User created succesfully");
                    getLoginFuncCB()
                })
                    .catch(()=>alert("Error"))
            })
    //Asenkron işlemlerde bir hata oluşursa, bu yakalanır ve konsola yazdırılır.
    } catch (error) {
        console.log("error",error)
    }
})
loginForm.addEventListener("submit",async(e)=>{
    e.preventDefault();
    const user={
        email:e.target.email.value,
        password:e.target.password.value,
        
    }
    //Bir API'ye (sunucuya) HTTP isteği göndermek için kullanılan bir JavaScript fonksiyonudur. Burada kullanıcının e-posta bilgisine göre kullanıcı verileri alınır
    fetch(`${usersApiUrl}?email=${user.email}`)
    //API'den dönen yanıtı (response) JSON formatına dönüştürmek için kullanılır. Çünkü çoğu API, verileri JSON formatında döndürür.
    //json-Veriyi basit bir şekilde düzenlemek ve API'ler arasında iletişim kurmak için çok uygundur
    .then(res=>res.json())
    .then(data=>{
       if(data[0].password===user.password){
        alert("Password is incorrect");
       }else{
        login.classList.add('hidden');
        home.innerHTML=htmlCode
       }
    })
})