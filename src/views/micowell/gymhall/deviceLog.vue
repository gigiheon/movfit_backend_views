<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="错误编号" prop="errorId">
        <el-input
          v-model="queryParams.errorId"
          placeholder="请输入错误编号"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="异常类型" prop="errorType">
        <el-select
          v-model="queryParams.errorType"
          clearable
          placeholder="请选择异常类型"
        >
          <el-option
            v-for="dict in dict.type.gym_device_error_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="蓝牙名称" prop="blueTooth">
        <el-input
          v-model="queryParams.blueTooth"
          placeholder="请输入蓝牙名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="日志类型" prop="logType">
        <el-select
          v-model="queryParams.logType"
          clearable
          placeholder="请选择日志类型"
        >
          <el-option
            v-for="dict in dict.type.gym_device_log_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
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
          v-hasPermi="['gymhall:deviceLog:add']"
          >新增</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['gymhall:deviceLog:edit']"
          >修改</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['gymhall:deviceLog:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          :loading="exportLoading"
          @click="handleExport"
          v-hasPermi="['gymhall:deviceLog:export']"
          >导出</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-receiving"
          size="mini"
          @click="getDeviceInfo"
          >查询统计数据</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="deviceLogList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column
        label="异常时间"
        align="center"
        prop="errorTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.errorTime, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column label="错误编号" align="center" prop="errorId" />
      <el-table-column label="异常类型" align="center" prop="errorType">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_device_error_type"
            :value="scope.row.errorType"
          />
        </template>
      </el-table-column>
      <el-table-column label="蓝牙名称" align="center" prop="blueTooth" />
      <el-table-column label="左电机" align="center" prop="leftTime" />
      <el-table-column label="右电机" align="center" prop="rightTime" />
      <el-table-column
        label="左电机温度"
        align="center"
        prop="leftTemperature"
      />
      <el-table-column
        label="右电机温度"
        align="center"
        prop="rightTemperature"
      />
      <el-table-column
        label="主板温度"
        align="center"
        prop="boardTemperature"
      />
      <el-table-column label="日志类型" align="center" prop="logType">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_device_log_type"
            :value="scope.row.logType"
          />
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['gymhall:deviceLog:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:deviceLog:remove']"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改设备日志对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="异常时间" prop="errorTime">
          <el-date-picker
            clearable
            size="small"
            v-model="form.errorTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="选择异常时间"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="错误编号" prop="errorId">
          <el-input v-model="form.errorId" placeholder="请输入错误编号" />
        </el-form-item>
        <el-form-item label="异常类型" prop="errorType">
          <el-select
            v-model="form.errorType"
            clearable
            placeholder="请选择异常类型"
          >
            <el-option
              v-for="dict in dict.type.gym_device_error_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="蓝牙名称blueTooth" prop="blueTooth">
          <el-input
            v-model="form.blueTooth"
            placeholder="请输入蓝牙名称blueTooth"
          />
        </el-form-item>
        <el-form-item label="左电机运行时间" prop="leftTime">
          <el-input
            v-model="form.leftTime"
            placeholder="请输入左电机运行时间"
          />
        </el-form-item>
        <el-form-item label="右电机运行时间" prop="rightTime">
          <el-input
            v-model="form.rightTime"
            placeholder="请输入右电机运行时间"
          />
        </el-form-item>
        <el-form-item label="日志类型" prop="logType">
          <el-select
            v-model="form.logType"
            clearable
            placeholder="请选择日志类型"
          >
            <el-option
              v-for="dict in dict.type.gym_device_log_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 设备统计信息对话框 -->
    <el-dialog
      :title="title"
      :visible.sync="deviceFlag"
      width="500px"
      append-to-body
    >
      <el-form
        ref="deviceCount"
        :model="deviceCount"
        :rules="rules"
        label-width="80px"
      >
        <el-form-item label="蓝牙名称" prop="blueTooth">
          <el-input v-model="deviceCount.blueTooth" />
        </el-form-item>
        <el-form-item label="累计运行时间" prop="time">
          <el-input v-model="deviceCount.time" />
        </el-form-item>
        <el-form-item label="出现错误数" prop="errorTime">
          <el-input v-model="deviceCount.errorTime" />
        </el-form-item>
      </el-form>
      <!-- <div slot="footer" class="dialog-footer">
        <el-button @click="cancel2">取 消</el-button>
      </div> -->
    </el-dialog>
  </div>
</template>

<script>
import {
  listDeviceLog,
  getDeviceLog,
  delDeviceLog,
  addDeviceLog,
  updateDeviceLog,
  exportDeviceLog,
  getInfo,
} from "@/api/micowell/deviceLog";

export default {
  name: "DeviceLog",
  dicts: ["gym_device_log_type", "gym_device_error_type"],
  data() {
    return {
      // 遮罩层
      loading: true,
      // 导出遮罩层
      exportLoading: false,
      deviceCount: {},
      deviceFlag: false,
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
      // 设备日志表格数据
      deviceLogList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        errorTime: null,
        errorId: null,
        errorType: null,
        blueTooth: null,
        leftTime: null,
        rightTime: null,
        logType: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询设备日志列表 */
    getList() {
      this.loading = true;
      listDeviceLog(this.queryParams).then((response) => {
        this.deviceLogList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    cancel2() {
      this.deviceFlag = false;
      this.deviceCount = {};
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        errorTime: null,
        errorId: null,
        errorType: null,
        createTime: null,
        blueTooth: null,
        leftTime: null,
        rightTime: null,
        logType: null,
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
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加设备日志";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getDeviceLog(id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改设备日志";
      });
    },
    /** 获取统计数据 */
    getDeviceInfo() {
      const blueTooth = this.queryParams.blueTooth;
      if(blueTooth != null && blueTooth != ''){
        getInfo(blueTooth).then((response) => {
        this.deviceCount = response.data;
        this.deviceCount.time = this.getHMS(this.deviceCount.time);
        this.deviceFlag = true;
        this.title = "设备统计信息";
      });
      }else{
        this.$modal.msg("请输入蓝牙名称");
      }
     
    },
    // 根据秒数转换成对应的时分秒
    getHMS(time) {
      const hour = parseInt(time / 3600) < 10 ? '0' + parseInt(time / 3600) : parseInt(time / 3600)
      const min = parseInt(time % 3600 / 60) < 10 ? '0' + parseInt(time % 3600 / 60) : parseInt(time % 3600 / 60)
      const sec = parseInt(time % 3600 % 60) < 10 ? '0' + parseInt(time % 3600 % 60) : parseInt(time % 3600 % 60)
      return hour + ':' + min + ':' + sec
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateDeviceLog(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addDeviceLog(this.form).then((response) => {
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
      const ids = row.id || this.ids;
      this.$modal
        .confirm('是否确认删除设备日志编号为"' + ids + '"的数据项？')
        .then(function () {
          return delDeviceLog(ids);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal
        .confirm("是否确认导出所有设备日志数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportDeviceLog(queryParams);
        })
        .then((response) => {
          this.$download.name(response.msg);
          this.exportLoading = false;
        })
        .catch(() => {});
    },
  },
};
</script>
