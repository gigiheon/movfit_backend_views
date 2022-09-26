<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="规则key" prop="ruleKey">
        <el-input
          v-model="queryParams.ruleKey"
          placeholder="请输入规则key"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="排序" prop="sort">
        <el-input
          v-model="queryParams.sort"
          placeholder="请输入排序"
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
          v-hasPermi="['gymhall:basicsRuleMini:add']"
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
          v-hasPermi="['gymhall:basicsRuleMini:edit']"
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
          v-hasPermi="['gymhall:basicsRuleMini:remove']"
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
          v-hasPermi="['gymhall:basicsRuleMini:export']"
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
      :data="basicsRuleMiniList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="内容" align="center" prop="id" /> -->
      <el-table-column label="标题" align="center" prop="title" />
      <el-table-column label="规则key" align="center" prop="ruleKey" />
      <el-table-column label="排序" align="center" prop="sort" />
      <!-- <el-table-column label="内容" align="center" prop="content" /> -->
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
            v-hasPermi="['gymhall:basicsRuleMini:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:basicsRuleMini:remove']"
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

    <!-- 添加或修改便携式基础规则对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="标题" prop="title">
          <el-input
            v-model="form.title"
            type="textarea"
            placeholder="请输入内容"
          />
        </el-form-item>
        <el-form-item label="英文标题" prop="titleEn">
          <el-input
            v-model="form.titleEn"
            type="textarea"
            placeholder="请输入内容"
          />
        </el-form-item>
         <el-form-item label="日文标题" prop="titleJp">
          <el-input
            v-model="form.titleJp"
            type="textarea"
            placeholder="请输入内容"
          />
        </el-form-item>
         <el-form-item label="韩文标题" prop="titleKr">
          <el-input
            v-model="form.titleKr"
            type="textarea"
            placeholder="请输入内容"
          />
        </el-form-item>
        <el-form-item label="规则key" prop="ruleKey">
          <el-input v-model="form.ruleKey" placeholder="请输入规则key" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input v-model="form.sort" placeholder="请输入排序" />
        </el-form-item>
         <el-form-item label="输入类型">
          <el-select v-model="showTxt" placeholder="请选择输入类型">
            <el-option label="富文本" :value="false"></el-option>
            <el-option label="普通文本" :value="true"></el-option>
          </el-select>
        </el-form-item>
         <el-form-item label="内容" v-if="showTxt">
          <el-input v-model="form.content" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="内容" v-else>
          <editor v-model="form.content" :min-height="192" />
        </el-form-item>
        <el-form-item label="英文内容" v-if="showTxt">
          <el-input v-model="form.contentEn" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="英文内容" v-else>
          <editor v-model="form.contentEn" :min-height="192" />
        </el-form-item>
        <el-form-item label="日文内容" v-if="showTxt">
          <el-input v-model="form.contentJp" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="日文内容" v-else>
          <editor v-model="form.contentJp" :min-height="192" />
        </el-form-item>
        <el-form-item label="韩文内容" v-if="showTxt">
          <el-input v-model="form.contentKr" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="韩文内容" v-else>
          <editor v-model="form.contentKr" :min-height="192" />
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
  listBasicsRuleMini,
  getBasicsRuleMini,
  delBasicsRuleMini,
  addBasicsRuleMini,
  updateBasicsRuleMini,
  exportBasicsRuleMini,
} from "@/api/micowell/basicsRuleMini";

export default {
  name: "BasicsRuleMini",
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
      // 便携式基础规则表格数据
      basicsRuleMiniList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      showTxt: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        title: null,
        ruleKey: null,
        sort: null,
        content: null,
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
    /** 查询便携式基础规则列表 */
    getList() {
      this.loading = true;
      listBasicsRuleMini(this.queryParams).then((response) => {
        this.basicsRuleMiniList = response.rows;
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
        title: null,
        titleEn: null,
        titleJp: null,
        titleKr: null,
        ruleKey: null,
        sort: null,
        content: null,
        contentEn: null,
        contentJp: null,
        contentKr: null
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
      this.title = "添加便携式基础规则";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getBasicsRuleMini(id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改便携式基础规则";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateBasicsRuleMini(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addBasicsRuleMini(this.form).then((response) => {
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
        .confirm('是否确认删除便携式基础规则编号为"' + ids + '"的数据项？')
        .then(function () {
          return delBasicsRuleMini(ids);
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
        .confirm("是否确认导出所有便携式基础规则数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportBasicsRuleMini(queryParams);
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
