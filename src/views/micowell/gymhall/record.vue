<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="蓝牙名称" prop="blueTooth">
        <el-input
          v-model="queryParams.blueTooth"
          placeholder="请输入蓝牙名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
    
      <el-form-item label="批次号" prop="testCode">
        <el-input
          v-model="queryParams.testCode"
          placeholder="请输入批次号"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="SN码" prop="snCode">
        <el-input
          v-model="queryParams.snCode"
          placeholder="请输入SN码"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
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
          v-hasPermi="['gymhall:record:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['gymhall:record:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['gymhall:record:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          :loading="exportLoading"
          @click="handleExport"
          v-hasPermi="['gymhall:record:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="recordList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="设备内部测试记录表" align="center" prop="id" /> -->
      <el-table-column label="批次号" align="center" prop="testCode" />
      <el-table-column label="SN码" align="center" prop="snCode" />
      <el-table-column label="蓝牙名称" align="center" prop="blueTooth" />
      <el-table-column label="电机1拉力 kg" align="center" prop="firstPull" />
      <el-table-column label="电机1速度 rpm" align="center" prop="firstSpeed" />
      <el-table-column label="电机1电机功率 w" align="center" prop="firstPower" />
      <el-table-column label="电机1温度" align="center" prop="firstTemperature" />
      <el-table-column label="电池电压" align="center" prop="firstVoltage" />
      <el-table-column label="电机2拉力 kg" align="center" prop="secondPull" />
      <el-table-column label="电机2速度 rpm" align="center" prop="secondSpeed" />
      <el-table-column label="电机2电机功率 w" align="center" prop="secondPower" />
      <el-table-column label="电机2温度" align="center" prop="secondTemperature" />
      <!-- <el-table-column label="电机1温度" align="center" prop="secondVoltage" /> -->
      <el-table-column label="拉力差值 kg" align="center" prop="subPull" />
      <el-table-column label="测试时间 s" align="center" prop="testTime" />
      <el-table-column label="判断结果" align="center" prop="status" />
      
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['gymhall:record:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:record:remove']"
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

    <!-- 添加或修改测试记录对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="蓝牙名称-唯一" prop="blueTooth">
          <el-input v-model="form.blueTooth" placeholder="请输入蓝牙名称-唯一" />
        </el-form-item>
        <el-form-item label="电机1拉力 kg" prop="firstPull">
          <el-input v-model="form.firstPull" placeholder="请输入电机1拉力 kg" />
        </el-form-item>
        <el-form-item label="电机1速度 rpm" prop="firstSpeed">
          <el-input v-model="form.firstSpeed" placeholder="请输入电机1速度 rpm" />
        </el-form-item>
        <el-form-item label="电机1电机功率 w" prop="firstPower">
          <el-input v-model="form.firstPower" placeholder="请输入电机1电机功率 w" />
        </el-form-item>
        <el-form-item label="电机1温度" prop="firstTemperature">
          <el-input v-model="form.firstTemperature" placeholder="请输入电机1温度" />
        </el-form-item>
        <el-form-item label="电机1温度" prop="firstVoltage">
          <el-input v-model="form.firstVoltage" placeholder="请输入电机1温度" />
        </el-form-item>
        <el-form-item label="电机2拉力 kg" prop="secondPull">
          <el-input v-model="form.secondPull" placeholder="请输入电机2拉力 kg" />
        </el-form-item>
        <el-form-item label="电机2速度 rpm" prop="secondSpeed">
          <el-input v-model="form.secondSpeed" placeholder="请输入电机2速度 rpm" />
        </el-form-item>
        <el-form-item label="电机2电机功率 w" prop="secondPower">
          <el-input v-model="form.secondPower" placeholder="请输入电机2电机功率 w" />
        </el-form-item>
        <el-form-item label="电机2温度" prop="secondTemperature">
          <el-input v-model="form.secondTemperature" placeholder="请输入电机2温度" />
        </el-form-item>
        <el-form-item label="电机1温度" prop="secondVoltage">
          <el-input v-model="form.secondVoltage" placeholder="请输入电机1温度" />
        </el-form-item>
        <el-form-item label="拉力差值 kg" prop="subPull">
          <el-input v-model="form.subPull" placeholder="请输入拉力差值 kg" />
        </el-form-item>
        <el-form-item label="测试时间 s" prop="testTime">
          <el-input v-model="form.testTime" placeholder="请输入测试时间 s" />
        </el-form-item>
        <el-form-item label="判断结果">
          <el-radio-group v-model="form.status">
            <el-radio label="1">请选择字典生成</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="批次号" prop="testCode">
          <el-input v-model="form.testCode" placeholder="请输入批次号" />
        </el-form-item>
        <el-form-item label="SN码-唯一" prop="snCode">
          <el-input v-model="form.snCode" placeholder="请输入SN码-唯一" />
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
import { listRecord, getRecord, delRecord, addRecord, updateRecord, exportRecord } from "@/api/micowell/record";

export default {
  name: "Record",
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
      // 测试记录表格数据
      recordList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        blueTooth: null,
        firstPull: null,
        firstSpeed: null,
        firstPower: null,
        firstTemperature: null,
        firstVoltage: null,
        secondPull: null,
        secondSpeed: null,
        secondPower: null,
        secondTemperature: null,
        secondVoltage: null,
        subPull: null,
        testTime: null,
        status: null,
        testCode: null,
        snCode: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询测试记录列表 */
    getList() {
      this.loading = true;
      listRecord(this.queryParams).then(response => {
        this.recordList = response.rows;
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
        blueTooth: null,
        createTime: null,
        firstPull: null,
        firstSpeed: null,
        firstPower: null,
        firstTemperature: null,
        firstVoltage: null,
        secondPull: null,
        secondSpeed: null,
        secondPower: null,
        secondTemperature: null,
        secondVoltage: null,
        subPull: null,
        testTime: null,
        status: "0",
        testCode: null,
        snCode: null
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
      this.title = "添加测试记录";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getRecord(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改测试记录";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateRecord(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addRecord(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除测试记录编号为"' + ids + '"的数据项？').then(function() {
        return delRecord(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal.confirm('是否确认导出所有测试记录数据项？').then(() => {
        this.exportLoading = true;
        return exportRecord(queryParams);
      }).then(response => {
        this.$download.name(response.msg);
        this.exportLoading = false;
      }).catch(() => {});
    }
  }
};
</script>
