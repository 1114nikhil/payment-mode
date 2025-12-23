import { Component } from '@angular/core';
import { GooglePayButtonModule } from '@google-pay/button-angular';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import {Payment} from "../services/payment";

interface Item{
  item:string;
  price:number;
}
@Component({
  selector: 'app-google-pay',
  imports: [GooglePayButtonModule,MatButtonModule],
  templateUrl: './google-pay.html',
  styleUrl: './google-pay.scss',
})
export class GooglePay {
 showGooglePay=false;

 itemList:Item[]=[];

 constructor(private router:Router,private service:Payment){}

 paymentRequest!:google.payments.api.PaymentDataRequest;

 async ngOnInit(){
  this.paymentRequest={
    apiVersion:2,
    apiVersionMinor:0,
    allowedPaymentMethods:[
      {
        type:"CARD",
      parameters:{
        allowedAuthMethods:['CRYPTOGRAM_3DS','PAN_ONLY'],
        allowedCardNetworks:['MASTERCARD','VISA','AMEX','DISCOVER',],
      },
      tokenizationSpecification:{
        type:'PAYMENT_GATEWAY',
        parameters:{
          gateway:'example',
          gatewayMerchantId:'exampleGatewayMerchantId'
        }
      }
    }
    ],
    merchantInfo:{
      merchantId:'1234567890',
      merchantName:'Demo Merchant'
    },
    transactionInfo:this.service.getTransactionInfo(this.itemList),
    shippingAddressRequired:true,
    shippingOptionRequired:true,
    shippingOptionParameters:this.service.getShippingOptions(),
    callbackIntents:['PAYMENT_AUTHORIZATION','SHIPPING_ADDRESS','SHIPPING_OPTION']
  };
 }

 async onLoadPaymentData(event:Event){
  const paymentData = (event as CustomEvent<google.payments.api.PaymentData>)
  this.service.processPayment(this.itemList,paymentData);
  debugger
  this.router.navigate(['/confirmationPage']);
 }

onPaymentDataChanged:google.payments.api.PaymentDataChangedHandler=(paymentDataRequestUpdate)=>{
  debugger
  console.log("onPaymetnDataChange",paymentDataRequestUpdate);
  let newTransactionInfo= this.service.getTransactionInfo(this.itemList, paymentDataRequestUpdate.shippingAddress,paymentDataRequestUpdate.shippingOptionData);
  const updatePaymentDataRequest:google.payments.api.PaymentDataRequestUpdate={newTransactionInfo:newTransactionInfo};
  return updatePaymentDataRequest;
 }
 onPaymentAuthorized:google.payments.api.PaymentAuthorizedHandler=(paymentData)=>{
  debugger
  console.log(paymentData)
  return {transactionState:'SUCCESS'}
 }
 onError=(event:ErrorEvent):void=>{
  console.log('error',event.error);
 }

 AddShoesToCart(){
  debugger
  this.itemList.push({item:"Nike dunks",price:150})
  console.log(this.itemList,"these are the list we got")

  this.showGooglePay=true
 }
}
