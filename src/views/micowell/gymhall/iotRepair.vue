<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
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
          placeholder="请输入设备类别id"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="体验馆" prop="ghId">
        <el-select
          v-model="queryParams.ghId"
          placeholder="请选择体验馆"
          clearable
          size="small"
        >
          <el-option
            v-for="gym in classification.ghClassList"
            :key="gym.ghId"
            :label="gym.ghName"
            :value="gym.ghId"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="用户" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入用户id"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="维修状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="维修状态"
          clearable
          size="small"
          style="width: 240px"
        >
          <el-option
            v-for="dict in dict.type.gym_repair_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="上门时间">
        <el-date-picker
          v-model="dateRange"
          size="small"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="联系人" prop="phone">
        <el-input
          v-model="queryParams.phone"
          placeholder="请输入电话号码"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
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
          v-hasPermi="['micowell:iotRepair:add']"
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
          v-hasPermi="['micowell:iotRepair:edit']"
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
          v-hasPermi="['micowell:iotRepair:remove']"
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
          v-hasPermi="['micowell:iotRepair:export']"
          >导出</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="iotRepairList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="设备维修id" align="center" prop="repairId" />
      <el-table-column label="设备编号" align="center" prop="nameKey" />
      <el-table-column label="设备类别id" align="center" prop="iotCategoryId" />
      <el-table-column label="体验馆id" align="center" prop="ghId" />
      <el-table-column label="用户id" align="center" prop="userId" />
      <el-table-column label="维修状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_repair_status"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column
        label="完成时间"
        align="center"
        prop="successTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{
            parseTime(scope.row.successTime, "{y}-{m}-{d} {h}:{i}:{s}")
          }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="预约上门时间"
        align="center"
        prop="comeTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{
            parseTime(scope.row.comeTime, "{y}-{m}-{d} {h}:{i}:{s}")
          }}</span>
        </template>
      </el-table-column>
      <el-table-column label="机器故障描述" align="center" prop="errorDesc" />
      <el-table-column label="设备图片" align="center" prop="img" />
      <el-table-column label="联系人电话号码" align="center" prop="phone" />
      <el-table-column label="用户地址" align="center" prop="address" />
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
            v-hasPermi="['micowell:iotRepair:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['micowell:iotRepair:remove']"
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

    <!-- 添加或修改设备预约维修对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="设备编号" prop="nameKey">
          <el-input v-model="form.nameKey" placeholder="请输入设备编号" />
        </el-form-item>
        <el-form-item label="设备类别id" prop="iotCategoryId">
          <el-input
            v-model="form.iotCategoryId"
            placeholder="请输入设备类别id"
          />
        </el-form-item>
        <el-form-item label="体验馆" prop="ghId">
          <el-select
            v-model="form.ghId"
            placeholder="请选择体验馆"
            clearable
            size="small"
          >
            <el-option
              v-for="gym in classification.ghClassList"
              :key="gym.ghId"
              :label="gym.ghName"
              :value="gym.ghId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="用户id" prop="userId">
          <el-input v-model="form.userId" placeholder="请输入用户id" />
        </el-form-item>
        <el-form-item label="维修状态" prop="edit_status">
          <el-select
            v-model="form.status"
            placeholder="维修状态"
            clearable
            size="small"
            style="width: 240px"
          >
            <el-option
              v-for="dict in dict.type.gym_repair_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value * 1"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="维修完成时间" prop="successTime">
          <el-date-picker
            v-model="form.successTime"
            type="datetime"
            placeholder="选择日期时间"
            default-time="12:00:00"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="预约上门时间" prop="comeTime">
          <el-date-picker
            v-model="form.comeTime"
            type="datetime"
            placeholder="选择日期时间"
            format="yyyy-MM-dd HH:mm:ss"
            value-format="yyyy-MM-dd HH:mm:ss"
            default-time="12:00:00"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="机器故障描述" prop="errorDesc">
          <el-input v-model="form.errorDesc" placeholder="请输入机器故障描述" />
        </el-form-item>
        <el-form-item label="设备图片" prop="img">
          <el-input v-model="form.img" placeholder="请输入设备图片" />
        </el-form-item>
        <el-form-item label="联系人电话号码" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入联系人电话号码" />
        </el-form-item>
        <el-form-item label="用户地址" prop="address">
          <el-input v-model="form.address" placeholder="请输入用户地址" />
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
import {
  listIotRepair,
  getIotRepair,
  delIotRepair,
  addIotRepair,
  updateIotRepair,
  exportIotRepair,
} from "@/api/micowell/iotRepair";
import { listGymhall } from "@/api/micowell/gymhall";
export default {
  name: "IotRepair",
  dicts: ["gym_repair_status"],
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
      // 设备预约维修表格数据
      iotRepairList: [],
      // 日期范围
      dateRange: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        nameKey: null,
        iotCategoryId: null,
        ghId: null,
        userId: null,
        status: null,
        successTime: null,
        comeTime: null,
        errorDesc: null,
        img: null,
        phone: null,
        address: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
      classification: {
        ghClassList: [],
      },
    };
  },
  created() {
    this.getList();
    this.getlistGymhall();
  },
  methods: {
    //查询所有体验馆
    getlistGymhall() {
      listGymhall().then((response) => {
        this.classification.ghClassList = response.rows;
      });
    },
    /** 查询设备预约维修列表 */
    getList() {
      this.loading = true;
      listIotRepair(this.addDateRange(this.queryParams, this.dateRange)).then(
        (response) => {
          this.iotRepairList = response.rows;
          this.total = response.total;
          this.loading = false;
        }
      );
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        repairId: null,
        nameKey: null,
        iotCategoryId: null,
        ghId: null,
        userId: null,
        createTime: null,
        status: 0,
        successTime: null,
        comeTime: null,
        errorDesc: null,
        img: null,
        phone: null,
        address: null,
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
      this.dateRange = [];
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.repairId);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加设备预约维修";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const repairId = row.repairId || this.ids;
      getIotRepair(repairId).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改设备预约维修";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.repairId != null) {
            updateIotRepair(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addIotRepair(this.form).then((response) => {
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
      const repairIds = row.repairId || this.ids;
      this.$modal
        .confirm('是否确认删除设备预约维修编号为"' + repairIds + '"的数据项？')
        .then(function () {
          return delIotRepair(repairIds);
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
        .confirm("是否确认导出所有设备预约维修数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportIotRepair(queryParams);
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
