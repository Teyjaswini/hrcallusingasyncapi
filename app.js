const cl = console.log;

function snackbar(msg, icon){
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 2000,
        showConfirmButton: false
    })
}

function hrCall(){
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;
        if(!error){
            cl('A Candidate is shortlisted for 1st Round')
            snackbar('A Candidate is shortlisted for 1st Round','success')
            firstTechInterview()
        }else{
            cl('Candidate is not shortlisted, looking for another candidate')
            snackbar('Candidate is not shortlisted','error')
        }
    }, 1500)
}

function firstTechInterview(){
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;
        if(!error){
            cl('A candidate is shortlisted for 2nd Round')
            snackbar('A candidate is shortlisted for 2nd Round','success')
            secondTechInterview()
        }else{
            cl('Candidate is poor in Basics')
            snackbar('Candidate is poor in Basics','error')
        }
    }, 1000)
}

function secondTechInterview(){
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;
        if(!error){
            cl('A candidate is shortlisted for Last Round')
            snackbar('A candidate is shortlisted for Last Round','success')
            finalRound()
        }else{
            cl('Candidate is very poor in Coding')
            snackbar('Candidate is very poor in Coding','error')
        }
    }, 800)
}

function finalRound(){
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;
        if(!error){
            cl('The candidate is selected for given Profile')
            snackbar('The candidate is selected for given Profile','success')
            hrDiscussion()
        }else{
            cl('The Candidate is not able to explain responsibilities')
            snackbar('Candidate failed in Final Round','error')
        }
    }, 500)
}

function hrDiscussion(){
    cl('Salary Discussion !!!')
    snackbar('Salary Discussion !!!','info')
}

hrCall()
