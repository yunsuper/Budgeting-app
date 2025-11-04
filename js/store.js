export const store = {
    currentFunds: 0,
    isFirstEdit: true,
    todayId: 1,
    dataList: [
        {
            id: 1,
            data: new Date().toLocaleDateString(),
        },
    ],
    detailList: {},
};

export function updateStore() {
    sessionStorage.setItem("store", JSON.stringify(store));
};

export function initStore() {
    const storage = sessionStorage.getItem("store");
    if (!storage) updateStorage(); 

    const { dataList, detailList, todayId, currentFunds, isFirstEdit } =
        JSON.parse(storage);
    
    store.dataList = dataList;
    store.detailList = detailList;
    store.todayId = todayId;
    store.currentFunds = currentFunds;
    store.isFirstEdit = isFirstEdit;
}
 
export function addNewHistory(newHistory) {
    try {
        console.log("newHistory", newHistory);
        if (store.detailList[todayId]) {
            store.detailList[todayId].push(newHistory);
        } else {
            store.detailList[todayId] = [newHistory];
        }

        store.currentFunds -= newHistory.amount;
        console.log("store", store);
        updateStore();
        return true;
    } catch (error) {
        console.log(error);
        return false;
    };
};

export function removeHistory(dataId, itemId) {
    try {
        store.detailList[dataId] = store.detailList[dataId].filter(
            ({ id, amount }) => {
                if (id === Number(itemId)) {
                    store.currentFunds += amount;
                }
                return id !== Number(itemId);
            });
        
        updateStore();
        return true;
    } catch (error) {
        console.log(error);
        return false;
    };

    
}