let deleteId;

function deleteUserId(id) {
    deleteId = id;
}

function deleteUser() {
    alert(deleteId);
    // Here we need to write logic to update localstorage users based on deleted id
    /*
        1. get users from localstorage 
        2. filter users localstorage based on deleted id 
        3. update users localstorage variable 
        4. set users localstorage item
    */
    alert('deleted');
}