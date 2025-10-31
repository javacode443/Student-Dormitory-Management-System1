// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

qinshihao:"",
qinshileixing:"",
qinshiweizhi:"",
qiandaoshijian:"请选择时间",
showqiandaoshijian:false,
qiandaozhuangtaiList:"已签到,超时签到".split(','),
qiandaozhuangtaiIndex:null,
zhanghao:"",
xingming:"",
xingbie:"",
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options?.id) {
this.setData({
editStatus: true
})


}
if(!this.data.userid){
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
getApp().globalData.userInfo=res?.data
userid = res?.data.id
}
let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
userid,
refid:id,
baseURL
})
//人脸识别
this.setData({
qiandaozhuangtaiList:  "已签到,超时签到".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
let refobjempty={}
for (var o in obj){

if(o=='qinshihao'){
refobjempty["qinshihao"]=obj[o]
ro.qinshihao = true;
continue;
}else{
}


if(o=='qinshileixing'){
refobjempty["qinshileixing"]=obj[o]
ro.qinshileixing = true;
continue;
}else{
}


if(o=='qinshiweizhi'){
refobjempty["qinshiweizhi"]=obj[o]
ro.qinshiweizhi = true;
continue;
}else{
}


if(o=='qiandaoshijian'){
refobjempty["qiandaoshijian"]=obj[o]
ro.qiandaoshijian = true;
continue;
}else{
}


if(o=='qiandaozhuangtai'){
refobjempty["qiandaozhuangtai"]=obj[o]
ro.qiandaozhuangtai = true;
continue;
}else{
}


if(o=='zhanghao'){
refobjempty["zhanghao"]=obj[o]
ro.zhanghao = true;
continue;
}else{
}


if(o=='xingming'){
refobjempty["xingming"]=obj[o]
ro.xingming = true;
continue;
}else{
}


if(o=='xingbie'){
refobjempty["xingbie"]=obj[o]
ro.xingbie = true;
continue;
}else{
}

}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
this.setData(refobjempty)
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
const  def_5= null  ;
this.data.qiandaozhuangtaiList.map((v, index) => {
if (v == data.qiandaozhuangtai|| (v == def_5 && def_5 !=null)) {
this.setData({
qiandaozhuangtaiIndex: index,
qiandaozhuangtai: v
})
}else if (this.data.qiandaozhuangtaiList.length == 1) {
this.setData({
qiandaozhuangtaiIndex: 0,
qiandaozhuangtai: v,
qiandaozhuangtaiList:[def_5]
})
}
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
qinshihao: data.qinshihao,
qinshileixing: data.qinshileixing,
qinshiweizhi: data.qinshiweizhi,
qiandaoshijian:utils.getCurrentDate("yMDhms"),
zhanghao: data.zhanghao,
xingming: data.xingming,
xingbie: data.xingbie,
}
this.setData(objtemp);

//ss读取
let h = this.data
let c = this.data
this.setData({
});

}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]
let zhanghao= getApp().globalData.userInfo.zhanghao
ro.zhanghao=true
this.setData({
zhanghao,
})
sessionReadArr.push('zhanghao')
let xingming= getApp().globalData.userInfo.xingming
ro.xingming=true
this.setData({
xingming,
})
sessionReadArr.push('xingming')
let xingbie= getApp().globalData.userInfo.xingbie
ro.xingbie=true
this.setData({
xingbie,
})
sessionReadArr.push('xingbie')
ro.qiandaozhuangtai=true

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {




this.setData({
qiandaoshijian:utils.getCurrentDate("yMDhms")
})





},





































onqiandaoshijianTap(){
this.setData({
showqiandaoshijian: true,
})

},
qiandaoshijianTap(e) {
this.setData({
qiandaoshijian: e.detail.data
})

let c = this.data;
let h = this.data;


},








async qiandaozhuangtaiChange(e) {
const selectedIndex = e.detail.value;
let  qiandaozhuangtai=this.data.qiandaozhuangtaiList[selectedIndex]
this.setData({
qiandaozhuangtaiIndex: selectedIndex,
qiandaozhuangtai
});
},






























async submit() {
let that = this
var query = wx.createSelectorQuery();




if(this.data.qiandaoshijian?.includes("请选择") || this.data.qiandaoshijian==""){
wx.showToast({
icon: "none",
title: `签到时间不能为空`,
})
return
}











const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
qinshihao: this.data. qinshihao,
qinshileixing: this.data. qinshileixing,
qinshiweizhi: this.data. qinshiweizhi,
qiandaoshijian: this.data. qiandaoshijian,
qiandaozhuangtai: this.data. qiandaozhuangtai,
zhanghao: this.data. zhanghao,
xingming: this.data. xingming,
xingbie: this.data. xingbie,
}
const detailId= getApp().globalData.detailId
const tableName= `yonghuqiandao`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;

if(!this.data.qinshihao ){
wx.showToast({
icon: "none",
title: `寝室号不能为空`,
})
return
}










































if(this.data.qiandaozhuangtaiList[this.data.qiandaozhuangtaiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `签到状态不能为空`,
})
return
}


































//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = this.data.id, crossuserid =this.data.userid) : ""

if(crossrefid && crossuserid) {
ruleForm['crossuserid'] = this.data.userid
ruleForm['crossrefid'] =this.data.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`yonghuqiandao`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算









if (ruleForm.id ) {
await update(`yonghuqiandao`, ruleForm)
}
else {
await add(`yonghuqiandao`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`yonghuqiandao`, ruleForm)
}
else {
await add(`yonghuqiandao`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},
onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})