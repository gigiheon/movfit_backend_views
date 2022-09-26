<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="问题类型" prop="ruleKey">
        <el-select
          v-model="queryParams.ruleKey"
          placeholder="问题类型"
          clearable
        >
          <el-option
            v-for="dict in dict.type.gym_question_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          ></el-option>
        </el-select>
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
      <el-form-item label="上线状态" prop="state">
        <el-input
          v-model="queryParams.state"
          placeholder="请输入上线状态"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <!-- <el-form-item label="内容类型" prop="contextType">
        <el-select v-model="queryParams.contextType" placeholder="请选择内容类型" clearable size="small">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item> -->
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
          v-hasPermi="['gymhall:basicsRuleMiniHelp:add']"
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
          v-hasPermi="['gymhall:basicsRuleMiniHelp:edit']"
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
          v-hasPermi="['gymhall:basicsRuleMiniHelp:remove']"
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
          v-hasPermi="['gymhall:basicsRuleMiniHelp:export']"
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
      :data="basicsRuleMiniHelpList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="标题" align="center" prop="title" />
      <el-table-column label="封面图" align="center" prop="cover">
        <template slot-scope="scope">
          <el-popover placement="top-start" trigger="click">
            <!--trigger属性值：hover、click、focus 和 manual-->
            <a :href="scope.row.cover" target="_blank" title="查看最大化图片">
              <img :src="scope.row.cover" style="width: 300px; height: 300px" />
            </a>
            <img
              slot="reference"
              :src="scope.row.cover"
              style="width: 50px; height: 50px; cursor: pointer"
            />
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="问题类型" align="center" prop="ruleKey">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_question_type"
            :value="scope.row.ruleKey"
          />
        </template>
      </el-table-column>
      <el-table-column label="排序" align="center" prop="sort" />
      <!-- <el-table-column label="内容" align="center" prop="content" /> -->
      <el-table-column label="上线状态" align="center" prop="state" />
      <!-- <el-table-column label="内容类型" align="center" prop="contextType" /> -->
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
            v-hasPermi="['gymhall:basicsRuleMiniHelp:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:basicsRuleMiniHelp:remove']"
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

    <!-- 添加或修改便携式帮助中心对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="问题类型" prop="ruleKey">
          <el-select v-model="form.ruleKey" placeholder="问题类型" clearable>
            <el-option
              v-for="dict in dict.type.gym_question_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="标题" prop="title" v-show="form.ruleKey != '6'">
          <el-input
            v-model="form.title"
            type="textarea"
            placeholder="请输入标题"
          />
        </el-form-item>
        <el-form-item
          label="英文标题"
          prop="titleEn"
          v-show="form.ruleKey != '6'"
        >
          <el-input
            v-model="form.titleEn"
            type="textarea"
            placeholder="请输入英文标题"
          />
        </el-form-item>
        <el-form-item
          label="日文标题"
          prop="titleJp"
          v-show="form.ruleKey != '6'"
        >
          <el-input
            v-model="form.titleJp"
            type="textarea"
            placeholder="请输入标题"
          />
        </el-form-item>
        <el-form-item
          label="韩文标题"
          prop="titleKr"
          v-show="form.ruleKey != '6'"
        >
          <el-input
            v-model="form.titleKr"
            type="textarea"
            placeholder="请输入标题"
          />
        </el-form-item>
        <el-form-item
          label="副标题"
          prop="subtitle"
          v-show="form.ruleKey != '6'"
        >
          <el-input
            v-model="form.subtitle"
            type="textarea"
            placeholder="请输入副标题"
          />
        </el-form-item>
        <el-form-item
          label="英文副标题"
          prop="subtitleEn"
          v-show="form.ruleKey != '6'"
        >
          <el-input
            v-model="form.subtitleEn"
            type="textarea"
            placeholder="请输入英文副标题"
          />
        </el-form-item>
        <el-form-item
          label="日文副标题"
          prop="subtitleJp"
          v-show="form.ruleKey != '6'"
        >
          <el-input
            v-model="form.subtitleJp"
            type="textarea"
            placeholder="请输入副标题"
          />
        </el-form-item>
         <el-form-item
          label="韩文副标题"
          prop="subtitleKr"
          v-show="form.ruleKey != '6'"
        >
          <el-input
            v-model="form.subtitleKr"
            type="textarea"
            placeholder="请输入副标题"
          />
        </el-form-item>
        <el-form-item label="封面图" prop="cover">
          <imageUpload v-model="form.cover" :limit="1" />
        </el-form-item>
         <el-form-item label="视频">
          <videoUpload v-model="form.url" />
        </el-form-item>
        <el-form-item label="英文视频">
          <videoUpload v-model="form.urlEn" />
        </el-form-item>
        <el-form-item label="日文视频">
          <videoUpload v-model="form.urlJp" />
        </el-form-item>
        <el-form-item label="韩文视频">
          <videoUpload v-model="form.urlKr" />
        </el-form-item>
        <el-form-item label="排序" prop="sort" v-show="form.ruleKey != '6'">
          <el-input v-model="form.sort" placeholder="请输入排序" />
        </el-form-item>

        <el-form-item label="回复内容" prop="content2" v-show="form.ruleKey == '6'">
          <el-input v-model="form.content2" placeholder="请输入回复内容" @input="changeinput"/>
        </el-form-item>
        <el-form-item label="英文回复内容" prop="contentEn2" v-show="form.ruleKey == '6'">
          <el-input v-model="form.contentEn2" placeholder="请输入英文回复内容" @input="changeinput"/>
        </el-form-item>

        <el-form-item label="内容" v-show="form.ruleKey != '6'">
          <editor v-model="form.content" :min-height="192" />
        </el-form-item>
        <el-form-item label="英文内容" v-show="form.ruleKey != '6'">
          <editor v-model="form.contentEn" :min-height="192" />
        </el-form-item>
        <el-form-item label="日文内容" v-show="form.ruleKey != '6'">
          <editor v-model="form.contentJp" :min-height="192" />
        </el-form-item>
        <el-form-item label="韩文内容" v-show="form.ruleKey != '6'">
          <editor v-model="form.contentKr" :min-height="192" />
        </el-form-item>
        <el-form-item label="回复关键字  以,分割" v-show="form.ruleKey == '6'">
          <el-input
            v-model="form.replyKeyword"
            placeholder="请输入回复关键字"
          />
        </el-form-item>
        <el-form-item label="上线状态" prop="state">
          <el-input v-model="form.state" placeholder="请输入上线状态" />
        </el-form-item>
        <el-form-item
          label="内容类型"
          prop="contextType"
          v-show="form.ruleKey == '6'"
        >
          <el-select v-model="form.contextType" placeholder="请选择内容类型">
            <el-option
              v-for="dict in dict.type.gym_data_type"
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
  </div>
</template>

<script>
import {
  listBasicsRuleMiniHelp,
  getBasicsRuleMiniHelp,
  delBasicsRuleMiniHelp,
  addBasicsRuleMiniHelp,
  updateBasicsRuleMiniHelp,
  exportBasicsRuleMiniHelp,
} from "@/api/micowell/basicsRuleMiniHelp";

export default {
  name: "BasicsRuleMiniHelp",
  dicts: ["gym_question_type", "gym_data_type"],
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
      // 便携式帮助中心表格数据
      basicsRuleMiniHelpList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        title: null,
        ruleKey: null,
        sort: null,
        content: null,
        state: null,
        contextType: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        ruleKey: [
          { required: true, message: "请选择问题类型", trigger: "blur" },
        ],
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    changeinput() {
      // var a = this.form.content2;
      // this.form.content2 = a;
      this.$forceUpdate();
    },
    /** 查询便携式帮助中心列表 */
    getList() {
      this.loading = true;
      listBasicsRuleMiniHelp(this.queryParams).then((response) => {
        this.basicsRuleMiniHelpList = response.rows;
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
        ruleKey: null,
        sort: null,
        content: null,
        content2: null,
        contentEn: null,
        contentEn2: null,
        state: null,
        contextType: null,
        cover: null,
        url: null,
        urlEn: null,
        subtitle: null,
        subtitleEn: null,
        replyKeyword: null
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
      this.title = "添加";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getBasicsRuleMiniHelp(id).then((response) => {
        this.form = response.data;
        this.form.content2 = this.form.content;
        this.form.contentEn2 = this.form.contentEn;
        var temp = this.form.replyKeyword;
        console.log(temp)
        if(temp != null && temp != ''){
          temp = temp.substring(1, temp.length - 1);
          var list = temp.split(',');
          console.log(list)
          var word = "";
          list.forEach(element => {
            element = element.substring(1, element.length-1);
            word += element;
            word += ',';
          });
          word = word.substring(0, word.length-1);
          this.form.replyKeyword = word;
        }
        this.open = true;
        this.title = "修改";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.ruleKey == "6") {
            this.form.content = this.form.content2;
            this.form.contentEn = this.form.contentEn2;
          }
          if (this.form.id != null) {
            updateBasicsRuleMiniHelp(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addBasicsRuleMiniHelp(this.form).then((response) => {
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
        .confirm('是否确认删除编号为"' + ids + '"的数据项？')
        .then(function () {
          return delBasicsRuleMiniHelp(ids);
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
        .confirm("是否确认导出所有数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportBasicsRuleMiniHelp(queryParams);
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
