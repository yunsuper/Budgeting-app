import { store, updateStorage } from "../store";
import { toHidden, toShow } from "../utils";

const $currentAssetInput = document.querySelector(".current-asset-input");
const $currentAssetValue = document.querySelector(".current-asset-value");
const $currentAssetBtn = document.querySelector(".current-asset-btn");
const $addItemBtn = document.querySelector(".add-item-btn");

export function initCurrentAsset() {
    renderCurrentAsset();
    addCurrentAssetEventListner();
}

function addCurrentAssetEventListner() { }

function renderCurrentAsset() {
    $currentAssetValue.textContent = store.currentFunds?.toLocaleString() ?? "-";   
    $currentAssetInput.value = store.currentFunds;
}