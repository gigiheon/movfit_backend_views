<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
       <el-form-item label="体验馆" prop="ghId">
        <el-select v-model="queryParams.ghId" placeholder="请选择体验馆" clearable size="small">
          <el-option
            v-for="gym in classification.ghClassList"
            :key="gym.ghId"
            :label="gym.ghName"
            :value="gym.ghId"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="设备编号" prop="nameKey">
        <el-input
          v-model="queryParams.nameKey"
          placeholder="请输入设备编号"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="设备类别" prop="iotCategoryId">
        <el-input
          v-model="queryParams.iotCategoryId"
          placeholder="请输入设备类别"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="在线状态" prop="onlineStatus">
        <el-select
          v-model="queryParams.onlineStatus"
          placeholder="在线状态"
          clearable
          size="small"
          style="width: 215px"
        >
          <el-option
            v-for="dict in dict.type.gym_online_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="设备状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="设备状态"
          clearable
          size="small"
          style="width: 215px"
        >
          <el-option
            v-for="dict in dict.type.gym_iot_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="使用状态" prop="useStatus">
        <el-select
          v-model="queryParams.useStatus"
          placeholder="使用状态"
          clearable
          size="small"
          style="width: 215px"
        >
          <el-option
            v-for="dict in dict.type.gym_iot_use_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['micowell:iot:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          :loading="exportLoading"
          @click="handleExport"
          v-hasPermi="['micowell:iot:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="iotList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="设备编号" align="center" prop="nameKey" />
      <el-table-column label="体验馆" align="center" prop="ghName" />
      <el-table-column label="设备名称" align="center" prop="deviceName" />
      <el-table-column label="设备类别" align="center" prop="iotCategoryName" />
      <!-- <el-table-column label="经度" align="center" prop="longitude" />
      <el-table-column label="纬度" align="center" prop="latitude" /> -->
      <el-table-column label="创建时间" align="center" prop="createTime" width="180">
        <template slot-scope="scope">
              <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="心跳时间" align="center" prop="heartTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.heartTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="在线状态" align="center" prop="onlineStatus" >
        <template slot-scope="scope">
          <dict-tag :options="dict.type.gym_online_status" :value="scope.row.onlineStatus"/>
        </template>
      </el-table-column>
      <el-table-column label="设备状态" align="center" prop="status" >
        <template slot-scope="scope">
          <dict-tag :options="dict.type.gym_iot_status" :value="scope.row.status"/>
        </template>
      </el-table-column>
      <el-table-column label="使用状态" align="center" prop="useStatus" >
        <template slot-scope="scope">
          <dict-tag :options="dict.type.gym_iot_use_status" :value="scope.row.useStatus"/>
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['micowell:iot:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['micowell:iot:remove']"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改设备对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="设备编号" prop="nameKey">
          <el-input v-model="form.nameKey" placeholder="请输入设备编号" />
        </el-form-item>
        <el-form-item label="设备名称" prop="deviceName">
          <el-input v-model="form.deviceName" placeholder="请输入设备名称" />
        </el-form-item>
         <el-form-item label="英文名称" prop="deviceNameEn">
          <el-input v-model="form.deviceNameEn" placeholder="请输入设备名称" />
        </el-form-item>
         <el-form-item label="日文名称" prop="deviceNameJp">
          <el-input v-model="form.deviceNameJp" placeholder="请输入设备名称" />
        </el-form-item>
         <el-form-item label="韩文名称" prop="deviceNameKr">
          <el-input v-model="form.deviceNameKr" placeholder="请输入设备名称" />
        </el-form-item>
       <el-form-item label="体验馆" prop="ghId">
          <el-select v-model="form.ghId" placeholder="请选择体验馆" clearable size="small">
          <el-option
            v-for="gym in classification.ghClassList"
            :key="gym.ghId"
            :label="gym.ghName"
            :value="gym.ghId"
          />
        </el-select>
      </el-form-item>
        <el-form-item label="设备类别" prop="iotCategoryId">
          <el-select v-model="form.iotCategoryId" placeholder="请选择设备类别" clearable size="small">
          <el-option
            v-for="gym in iotCategoryData.iotCategoryList"
            :key="gym.iotCategoryId"
            :label="gym.iotName"
            :value="gym.iotCategoryId"
          />
        </el-select>
        </el-form-item>
        <el-form-item label="在线状态" prop="onlineStatus">
           <el-select
            v-model="form.onlineStatus"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_online_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value * 1"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="设备状态" prop="status">
            <el-select
            v-model="form.status"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_iot_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value * 1"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="使用状态" prop="useStatus">
             <el-select
            v-model="form.useStatus"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_iot_use_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value * 1"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listIot, getIot, delIot, addIot, updateIot, exportIot } from "@/api/micowell/iot";
import { listGymhall } from "@/api/micowell/gymhall";
import { listIotCategory } from "@/api/micowell/iotCategory";
export default {
  name: "Iot",
  dicts: ['gym_online_status','gym_iot_status','gym_iot_use_status'],
  data() {
    return {
      // 遮罩层
      loading: true,
      // 导出遮罩层
      exportLoading: false,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 设备表格数据
      iotList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        ghId: null,
        nameKey: null,
        deviceName: null,
        iotCategoryId: null,
        lng: null,
        lat: null,
        createTime: null,
        onlineStatus: null,
        heartTime: null,
        status: null,
        useStatus: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      },
      classification:{
        ghClassList:[]
      },
      iotCategoryData:{
        iotCategoryList:[]
      }
    };
  },
  created() {
    this.getList();
    this.getlistGymhall();
    this.getIotCategoryList();
  },
  methods: {
    //查询所有体验馆
    getlistGymhall(){
      listGymhall().then(response => {
        this.classification.ghClassList = response.rows
      })
    },
    //查询所有设备类别
    getIotCategoryList(){
      listIotCategory().then(response => {
        this.iotCategoryData.iotCategoryList = response.rows
        console.log("查询所有设备类别:"+ this.iotCategoryData.iotCategoryList)
      })
    },
    /** 查询设备列表 */
    getList() {
      this.loading = true;
      listIot(this.queryParams).then(response => {
        this.iotList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        ghId: null,
        nameKey: null,
        deviceName: null,
        deviceNameEn: null,
        deviceNameJp: null,
        deviceNameKr: null,
        iotCategoryId: null,
        lng: null,
        lat: null,
        createTime: null,
        updateTime: null,
        onlineStatus: 0,
        heartTime: null,
        status: 0,
        useStatus: 0,
        remark: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加设备";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      getIot(row.nameKey).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改设备";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateIot(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addIot(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const iotIds = row.id || this.ids;
      this.$modal.confirm('是否确认删除设备编号为"' + row.deviceName + '"的数据项？').then(function() {
        return delIot(iotIds);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal.confirm('是否确认导出所有设备数据项？').then(() => {
        this.exportLoading = true;
        return exportIot(queryParams);
      }).then(response => {
        this.$download.name(response.msg);
        this.exportLoading = false;
      }).catch(() => {});
    }
  }
};
</script>
