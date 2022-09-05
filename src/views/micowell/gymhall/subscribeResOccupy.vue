<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
    >
      <el-form-item label="用户id" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入用户id"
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
      <el-form-item label="资源id" prop="resId">
        <el-input
          v-model="queryParams.resId"
          placeholder="请输入资源id"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="预约时间" prop="subscribeTime">
        <el-date-picker
          clearable
          size="small"
          v-model="dateRange"
          style="width: 240px"
          type="daterange"
          range-separator="-"
          value-format="yyyy-MM-dd"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择状态"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_reservation_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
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
          v-hasPermi="['micowell:subscribeResOccupy:add']"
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
          v-hasPermi="['micowell:subscribeResOccupy:edit']"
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
          v-hasPermi="['micowell:subscribeResOccupy:remove']"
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
          v-hasPermi="['micowell:subscribeResOccupy:export']"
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
      :data="subscribeResOccupyList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="预约id" align="center" prop="occupyId" />
      <el-table-column label="用户id" align="center" prop="userId" />
      <el-table-column label="体验馆id" align="center" prop="ghId" />
      <el-table-column label="资源id" align="center" prop="resId" />
      <el-table-column
        label="预约时间"
        align="center"
        prop="subscribeTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.subscribeTime, "{y}-{m}-{d} {h}:{i}:{s}") }}</span>
        </template>   
      </el-table-column>
      <el-table-column label="状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_reservation_status"
            :value="scope.row.status"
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
            v-hasPermi="['micowell:subscribeResOccupy:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['micowell:subscribeResOccupy:remove']"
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

    <!-- 添加或修改预约资源占用对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="用户id" prop="userId">
          <el-input v-model="form.userId" placeholder="请输入用户id" />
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
        <el-form-item label="资源id" prop="resId">
          <el-input v-model="form.resId" placeholder="请输入资源id" />
        </el-form-item>
        <el-form-item label="预约时间" prop="subscribeTime">
          <el-date-picker
            v-model="form.subscribeTime"
            type="datetime"
            value-format="yyyy-MM-dd HH:mm:ss"
            placeholder="选择日期时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="form.status"
            placeholder="请选择状态"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_reservation_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value * 1"
            />
          </el-select>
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
  listSubscribeResOccupy,
  getSubscribeResOccupy,
  delSubscribeResOccupy,
  addSubscribeResOccupy,
  updateSubscribeResOccupy,
  exportSubscribeResOccupy,
} from "@/api/micowell/subscribeResOccupy";
import { listGymhall } from "@/api/micowell/gymhall";
export default {
  name: "SubscribeResOccupy",
  dicts: ["gym_reservation_status"],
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
      dateRange: [],
      // 总条数
      total: 0,
      // 预约资源占用表格数据
      subscribeResOccupyList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userId: null,
        ghId: null,
        resId: null,
        subscribeTime: null,
        status: null,
        params:null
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
    /** 查询预约资源占用列表 */
    getList() {
      this.loading = true;
      listSubscribeResOccupy(this.addDateRange(this.queryParams, this.dateRange)).then((response) => {
        this.subscribeResOccupyList = response.rows;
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
        occupyId: null,
        userId: null,
        ghId: null,
        resId: null,
        subscribeTime: null,
        status: null,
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
      this.dateRange = null;
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.occupyId);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加预约资源占用";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const occupyId = row.occupyId || this.ids;
      getSubscribeResOccupy(occupyId).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改预约资源占用";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.occupyId != null) {
            updateSubscribeResOccupy(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSubscribeResOccupy(this.form).then((response) => {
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
      const occupyIds = row.occupyId || this.ids;
      this.$modal
        .confirm('是否确认删除预约资源占用编号为"' + occupyIds + '"的数据项？')
        .then(function () {
          return delSubscribeResOccupy(occupyIds);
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
        .confirm("是否确认导出所有预约资源占用数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportSubscribeResOccupy(queryParams);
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
