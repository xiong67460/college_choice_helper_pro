<template>
  <div style="font-size:40px;font-weight:bold;color: red;text-align: center;margin-bottom: 35px;">
    欢迎来到!
  </div>
  <div>
    <button @click="information_show">更多信息</button>
  </div>
  <div>
    <el-button type="info" plain>Info</el-button>
  </div>
  <div>
    <el-button  @click="goToManager">后台管理系统</el-button>
  </div>
</template>
<script setup>
const information_show = () => {
  alert("项目名:1");
}
const goToManager=()=> {
  location.href = '/manager'// 这里会跳转到 '/manager' 路由
}
</script>
