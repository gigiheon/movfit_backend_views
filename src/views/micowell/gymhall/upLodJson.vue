<template>
  <div style="margin-top:40px;margin-left:100px">
    <el-row :gutter="15">
      <el-form ref="elForm" :model="formData" :rules="rules" size="small" label-width="100px"
        label-position="top">
        <el-col :span="12">
          <el-form-item label="最大预约次数" prop="subNumMax">
            <el-input v-model="formData.subNumMax" placeholder="请输入最大预约次数" show-word-limit clearable
              prefix-icon='el-icon-edit' :style="{width: '50%'}"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="最大预约天数" prop="subDayMax">
            <el-input v-model="formData.subDayMax" placeholder="请输入最大预约天数" clearable
              prefix-icon='el-icon-edit' :style="{width: '50%'}"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="运营设备数量" prop="deviceNum">
            <el-input v-model="formData.deviceNum" placeholder="请输入运营设备数量" clearable
              prefix-icon='el-icon-edit' :style="{width: '50%'}"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="体验馆里最多可进人数" prop="insidePeopleMax">
            <el-input v-model="formData.insidePeopleMax" placeholder="请输入体验馆里最多可进人数" clearable
              :style="{width: '50%'}"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item size="large">
            <el-button type="primary" @click="submitForm">提交</el-button>
            <el-button @click="resetForm">重置</el-button>
          </el-form-item>
        </el-col>
      </el-form>
    </el-row>
  </div>
</template>
<script>
import { listConfig, getConfig, delConfig, addConfig, updateConfig, exportConfig, refreshCache } from "@/api/system/config";
export default {
  components: {},
  props: [],
  data() {
    return {
      formData: {
        subNumMax: '',
        subDayMax: undefined,
        deviceNum: undefined,
        insidePeopleMax: undefined,
      },
      submitFormData:{
        id: undefined,
        ghId: undefined,
        configVal: undefined,
      },
      rules: {
        subNumMax: [{
          required: true,
          message: '请输入最大预约次数',
          trigger: 'blur'
        }],
        subDayMax: [{
          required: true,
          message: '请输入最大预约天数',
          trigger: 'blur'
        }],
        deviceNum: [{
          required: true,
          message: '请输入运营设备数量',
          trigger: 'blur'
        }],
        insidePeopleMax: [{
          required: true,
          message: '请输入体验馆里最多可进人数',
          trigger: 'blur'
        }],
      },
    }
  },
  computed: {},
  watch: {},
  created() {},
  mounted() {},
  methods: {
    submitForm() {
      this.$refs['elForm'].validate(valid => {
        if (valid) {
          if (this.formData.configId != undefined) {
            // updateConfig(this.form).then(response => {
            //   this.$modal.msgSuccess("修改成功");
            //   this.open = false;
            //   this.getList();
            // });
          } else {
            var jsonStr = JSON.stringify(this.formData)
            configForm.
            addConfig(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      })
    },
    resetForm() {
      this.$refs['elForm'].resetFields()
    },
  }
}

</script>
<style>
</style>
