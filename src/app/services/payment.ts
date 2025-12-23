import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Payment {
  shippingOptions=[{
    id:'free',
    label:'Free Shipping',
    description:'Arives in 5 to 7 days',
    price:0
  },{
  id:'express',
    label:'Express Shipping',
    description:'$10-Arives in 2 days',
    price:10}
]

taxRate=0.18
  processPayment(itemToBuy: any, googlePayInfo: any) {
    console.log("item to buy",itemToBuy);
    console.log("Payment Successful",googlePayInfo);
  }
  
  getTransactionInfo(itemList: any[], address?:google.payments.api.Address,selectedShippingOption?: google.payments.api.SelectionOptionData ){
    debugger
    let displayItemsList:google.payments.api.DisplayItem[]=[];
    if(itemList.length==0){
      let transInfo:google.payments.api.TransactionInfo={
        displayItems:displayItemsList,
        totalPrice:"0",
        totalPriceStatus:'FINAL',
        totalPriceLabel:'Total',
        currencyCode:'USD',
        countryCode:'IN',
      }
      return transInfo;
    }

    let total=itemList[0].price
    displayItemsList.push({label:'Sub total', price:total.toString(),type:'SUBTOTAL'})
    let shippingOptions= this.shippingOptions.find(x=> x.id==selectedShippingOption?.id)
    displayItemsList.push({label:'Shipping',price:shippingOptions!.price.toString(),type:'SHIPPING_OPTION'})
    displayItemsList.push({label:'Tax',price:this.taxRate.toString(),type:'TAX'})
    total=(total * this.taxRate)+total+shippingOptions!.price;

    let transInfo:google.payments.api.TransactionInfo={
      displayItems:displayItemsList,
      totalPrice:total.toString(),
      totalPriceStatus:'FINAL',
       totalPriceLabel:'Total',
        currencyCode:'USD',
        countryCode:'IN',
    }
  return transInfo;
  }
  getShippingOptions(): google.payments.api.ShippingOptionParameters| undefined {
    return{
      defaultSelectedOptionId:'free',
      shippingOptions:this.shippingOptions.map((x:any)=>({
        id:x.id,
        label:x.label,
        description:x.description
      }))
    }
  }
}
