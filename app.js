const cl = console.log;

function hrCall(){
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;
        if(!error){
            cl('A Candidate is shortlisted for 1st Round')
            firstTechInterview()
        }else{
            cl('Candidate is not shortlisted, looking for another candidate')
        }
    }, 1500)
}

function firstTechInterview(){
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;
        if(!error){
            cl(`A candidate is shortlisted for 2nd Round`)
            secondTechInterview()
        }else{
            cl(`Candidate is poor in Basics`)
        }
    }, 1000)
}

function secondTechInterview(){
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;
        if(!error){
            cl(`A candidate is shortlisted for Last Round`)
            finalRound()
        }else{
            cl(`Candidate is  very poor in Coding`)
        }
    }, 800)
}


function finalRound(){
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;
        if(!error){
            cl(`The candidate is selected for given Profile`)
            hrDiscussion()
        }else{
            cl(`The Candidate is not able to explain his/her responsibilites`)
        }
    }, 500)
}


function hrDiscussion(){
    cl(`Salary !!!`)
}

hrCall()

