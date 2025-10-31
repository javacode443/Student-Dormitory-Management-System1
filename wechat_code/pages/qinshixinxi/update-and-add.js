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
qinshitupian:"",
qinshileixingList:"男生,女生".split(','),
qinshileixingIndex:null,
qinshiweizhi:"",
kezhurenshu:"",
chuangweishu:"",
yizhurenshu:"",
storeupnum: '0',
qinshisheshi:"",
qinshiguiding:"",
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
qinshileixingList:  "男生,女生".split(',')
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


if(o=='qinshitupian'){
refobjempty['qinshitupianPath']=baseURL+ obj[o].split(",")[0]
ro.qinshitupian = true;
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


if(o=='kezhurenshu'){
refobjempty["kezhurenshu"]=obj[o]
ro.kezhurenshu = true;
continue;
}else{
}


if(o=='chuangweishu'){
refobjempty["chuangweishu"]=obj[o]
ro.chuangweishu = true;
continue;
}else{
}


if(o=='yizhurenshu'){
refobjempty["yizhurenshu"]=obj[o]
ro.yizhurenshu = true;
continue;
}else{
}


if(o=='qinshisheshi'){
refobjempty["qinshisheshi"]=obj[o]
ro.qinshisheshi = true;
continue;
}else{
}


if(o=='qinshiguiding'){
refobjempty["qinshiguiding"]=obj[o]
ro.qinshiguiding = true;
continue;
}else{
}


if(o=='storeupnum'){
refobjempty["storeupnum"]=obj[o]
ro.storeupnum = true;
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
const  def_3= null  ;
this.data.qinshileixingList.map((v, index) => {
if (v == data.qinshileixing|| (v == def_3 && def_3 !=null)) {
this.setData({
qinshileixingIndex: index,
qinshileixing: v
})
}else if (this.data.qinshileixingList.length == 1) {
this.setData({
qinshileixingIndex: 0,
qinshileixing: v,
qinshileixingList:[def_3]
})
}
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
qinshihao: data.qinshihao,
qinshitupian:data?.qinshitupian?.split(',')[0],
qinshitupianPath:baseURL+data?.qinshitupian?.split(',')[0],
qinshiweizhi: data.qinshiweizhi,
kezhurenshu: data.kezhurenshu,
chuangweishu: data.chuangweishu,
yizhurenshu: data.yizhurenshu,
qinshisheshi: data.qinshisheshi,
qinshiguiding: data.qinshiguiding,
storeupnum: '0',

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










},





















uploadqinshitupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
qinshitupianPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
url: `${baseURL}/file/upload`,
filePath: res.tempFilePaths[0],
name: 'file',
header: {
'Token': wx.getStorageSync('token')
},
success: (uploadFileRes) => {
let result = JSON.parse(uploadFileRes.data);
// result.file是上传成功为网络图片的名称
if (result.code == 0) {
this.setData({
qinshitupian: 'file/' + result.file
})
} else {
wx.showToast({
title: result.msg,
icon: 'none',
duration: 2000
});
}
}
})

this.setData({
face: tempFilePaths[0]
});

}
})
},








async qinshileixingChange(e) {
const selectedIndex = e.detail.value;
let  qinshileixing=this.data.qinshileixingList[selectedIndex]
this.setData({
qinshileixingIndex: selectedIndex,
qinshileixing
});
},








































qinshisheshiInput(e) {
this.setData({
qinshisheshi: e.detail.value // 每次输入变化时更新文本框的值
});
},









qinshiguidingInput(e) {
this.setData({
qinshiguiding: e.detail.value // 每次输入变化时更新文本框的值
});
},















async submit() {
let that = this
var query = wx.createSelectorQuery();
// 在 Page 中的某个方法中调用

query.select('#qinshisheshi').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
qinshisheshi: res[0].dataset.info
})
})
// 在 Page 中的某个方法中调用

query.select('#qinshiguiding').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
qinshiguiding: res[0].dataset.info
})
})

















const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
qinshihao: this.data. qinshihao,
qinshitupian:this.data.qinshitupian?.replace(regex, ""),
qinshileixing: this.data. qinshileixing,
qinshiweizhi: this.data. qinshiweizhi,
kezhurenshu: this.data. kezhurenshu,
chuangweishu: this.data. chuangweishu,
yizhurenshu: this.data. yizhurenshu,
storeupnum: this.data. storeupnum,
qinshisheshi:this.data. qinshisheshi,
qinshiguiding:this.data. qinshiguiding,
}
const detailId= getApp().globalData.detailId
const tableName= `qinshixinxi`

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



















if(!this.data.qinshileixing ){
wx.showToast({
icon: "none",
title: `寝室类型不能为空`,
})
return
}






if(this.data.qinshileixingList[this.data.qinshileixingIndex]==undefined ){
wx.showToast({
icon: "none",
title: `寝室类型不能为空`,
})
return
}






















if(!this.data.chuangweishu ){
wx.showToast({
icon: "none",
title: `床位数不能为空`,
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
let corssRes = await list(`qinshixinxi`, params)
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
await update(`qinshixinxi`, ruleForm)
}
else {
await add(`qinshixinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`qinshixinxi`, ruleForm)
}
else {
await add(`qinshixinxi`, ruleForm)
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