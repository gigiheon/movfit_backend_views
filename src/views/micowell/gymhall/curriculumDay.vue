<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="计划课程" prop="curriculumPlanId">
        <el-input
          v-model="queryParams.curriculumPlanTitle"
          placeholder="请输入计划课程名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <!-- <el-form-item label="锻炼日" prop="day">
        <el-select v-model="queryParams.day" placeholder="请选择锻炼日" clearable size="small" @keyup.enter.native="handleQuery">
            <el-option label="周一" value="1" />
            <el-option label="周二" value="2" />
            <el-option label="周三" value="3" />
            <el-option label="周四" value="4" />
            <el-option label="周五" value="5" />
            <el-option label="周六" value="6" />
            <el-option label="周日" value="7" />
          </el-select>
      </el-form-item>
       -->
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
          v-hasPermi="['gymhall:curriculumDay:add']"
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
          v-hasPermi="['gymhall:curriculumDay:edit']"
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
          v-hasPermi="['gymhall:curriculumDay:remove']"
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
          v-hasPermi="['gymhall:curriculumDay:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="curriculumDayList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="锻炼日" align="center" prop="id" /> -->
      <el-table-column label="计划课程" align="center" prop="curriculumPlanTitle" />
      <el-table-column label="锻炼日" align="center" prop="day" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['gymhall:curriculumDay:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:curriculumDay:remove']"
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

    <!-- 添加或修改计划周期对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="计划课程" prop="curriculumPlanId">
          <el-select
            v-model="form.curriculumPlanId"
            placeholder="请选择计划课程id"
            clearable
          >
            <el-option
              v-for="item in curriculumList.plan"
              :key="item.id"
              :label="item.curriculumTitle"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="锻炼日" prop="day">
          <el-select v-model="form.day" placeholder="请选择锻炼日">
            <el-option label="周一" value="1" />
            <el-option label="周二" value="2" />
            <el-option label="周三" value="3" />
            <el-option label="周四" value="4" />
            <el-option label="周五" value="5" />
            <el-option label="周六" value="6" />
            <el-option label="周日" value="7" />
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
import { listCurriculumDay, getCurriculumDay, delCurriculumDay, addCurriculumDay, updateCurriculumDay, exportCurriculumDay } from "@/api/micowell/curriculumDay";
import { listCurriculum } from "@/api/micowell/curriculum";

export default {
  name: "CurriculumDay",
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
      // 计划周期表格数据
      curriculumDayList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        curriculumPlanId: null,
        day: null,
        curriculumPlanTitle: null
      },
      // 表单参数
      form: {},
      // 课程列表
      curriculumList: {
        plan: [],
        normal: []
      },
      // 表单校验
      rules: {
        curriculumPlanId: [
          { required: true, message: "请选择计划课程", trigger: "blur" },
        ],
        day: [
          { required: true, message: "请选择锻炼周期", trigger: "blur" },
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询计划周期列表 */
    getList() {
      this.loading = true;
      listCurriculumDay(this.queryParams).then(response => {
        this.curriculumDayList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    //查询课程目录
    getCurriculumList() {
      listCurriculum().then((res) => {
        console.log(res);
        var rows = res.rows;
        rows.forEach((element) => {
          if (element.curriculumType == 1 && element.createUser == null && element.curriculumStatus == "0") {
            this.curriculumList.plan.push(element);
          } else if (
            element.curriculumType == 0 &&
            element.createUser == null &&
            element.curriculumStatus == "0"
          ) {
            this.curriculumList.normal.push(element);
          }
        });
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
        curriculumPlanId: null,
        day: null,
        curriculumList: [],
      };
      this.resetForm("form");
      this.curriculumList = {
        plan: [],
        normal: [],
      };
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
      this.getCurriculumList();
      this.open = true;
      this.title = "添加计划周期";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getCurriculumDay(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改计划周期";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateCurriculumDay(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addCurriculumDay(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除计划周期编号为"' + ids + '"的数据项？').then(function() {
        return delCurriculumDay(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal.confirm('是否确认导出所有计划周期数据项？').then(() => {
        this.exportLoading = true;
        return exportCurriculumDay(queryParams);
      }).then(response => {
        this.$download.name(response.msg);
        this.exportLoading = false;
      }).catch(() => {});
    }
  }
};
</script>
