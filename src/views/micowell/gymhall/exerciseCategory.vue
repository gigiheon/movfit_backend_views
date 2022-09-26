<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="类别名称" prop="categoryName">
        <el-input
          v-model="queryParams.categoryName"
          placeholder="请输入类别名称"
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
          v-hasPermi="['gymhall:exerciseCategory:add']"
          >新增</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="exerciseCategoryList"
      row-key="id"
      default-expand-all
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
    >
      <el-table-column label="类别名称" prop="categoryName" />
      <el-table-column label="命令" align="center" prop="categoryCmd" />
      <el-table-column label="类别属性" align="center" prop="categoryAttribute">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_category_attribute"
            :value="scope.row.categoryAttribute"
          />
        </template>
      </el-table-column>
      <el-table-column label="锻炼类型" align="center" prop="categoryType">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_category_type"
            :value="scope.row.categoryType"
          />
        </template>
      </el-table-column>
      <el-table-column label="封面图" align="center" prop="categoryIcon">
        <template slot-scope="scope">
          <el-popover placement="top-start" trigger="click">
            <!--trigger属性值：hover、click、focus 和 manual-->
            <a
              :href="baseImageUrl + scope.row.categoryIcon"
              target="_blank"
              title="查看最大化图片"
            >
              <img
                :src="baseImageUrl + scope.row.categoryIcon"
                style="width: 300px; height: 300px"
              />
            </a>
            <img
              slot="reference"
              :src="baseImageUrl + scope.row.categoryIcon"
              style="width: 50px; height: 50px; cursor: pointer"
            />
          </el-popover>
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
            v-hasPermi="['gymhall:exerciseCategory:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-plus"
            @click="handleAdd(scope.row)"
            v-hasPermi="['gymhall:exerciseCategory:add']"
            >新增</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:exerciseCategory:remove']"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 添加或修改锻炼分类对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal="false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="父级" prop="categoryParid">
          <treeselect
            v-model="form.categoryParid"
            :options="exerciseCategoryOptions"
            :normalizer="normalizer"
            placeholder="请选择父级"
          />
        </el-form-item>
        <el-form-item label="类别名称" prop="categoryName">
          <el-input v-model="form.categoryName" placeholder="请输入类别名称" />
        </el-form-item>
        <el-form-item label="类别英文名称" prop="categoryNameEn">
          <el-input v-model="form.categoryNameEn" placeholder="请输入类别英文名称" />
        </el-form-item>
        <el-form-item label="类别日文名称" prop="categoryNameJp">
          <el-input v-model="form.categoryNameJp" placeholder="请输入类别名称" />
        </el-form-item>
        <el-form-item label="类别韩文名称" prop="categoryNameKr">
          <el-input v-model="form.categoryNameKr" placeholder="请输入类别名称" />
        </el-form-item>
        <el-form-item label="锻炼事件" prop="categoryEvent">
          <el-select
            v-model="form.categoryEvent"
            placeholder="锻炼事件"
            clearable
            size="small"
            style="width: 215px"
          >
            <el-option
              v-for="dict in dict.type.gym_category_event"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="类别属性" prop="categoryAttribute">
          <el-select
            v-model="form.categoryAttribute"
            placeholder="类别属性"
            clearable
            size="small"
            style="width: 215px"
          >
            <el-option
              v-for="dict in dict.type.gym_category_attribute"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="锻炼类型" prop="categoryType">
          <el-select
            v-model="form.categoryType"
            placeholder="锻炼类型"
            clearable
            size="small"
            style="width: 215px"
          >
            <el-option
              v-for="dict in dict.type.gym_category_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value * 1"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="课程类型" prop="curriculumType">
          <el-select
            v-model="form.curriculumType"
            placeholder="课程类型"
            clearable
            size="small"
            style="width: 215px"
          >
            <el-option
              v-for="dict in dict.type.gym_curriculum_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="机器命令" prop="categoryCmd">
          <el-input v-model="form.categoryCmd" placeholder="请输入机器命令" />
        </el-form-item>
        <el-form-item label="图标" prop="categoryIcon">
          <imageUpload v-model="form.categoryIcon" :limit="1" />
        </el-form-item>
        <el-form-item label="排序" prop="zebraOrder">
          <el-input v-model="form.zebraOrder" placeholder="请输入排序" />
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
  listExerciseCategory,
  getExerciseCategory,
  delExerciseCategory,
  addExerciseCategory,
  updateExerciseCategory,
  exportExerciseCategory,
} from "@/api/micowell/exerciseCategory";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
  name: "ExerciseCategory",
  dicts: [
    "gym_category_type",
    "gym_category_event",
    "gym_category_attribute",
    "gym_curriculum_type",
  ],
  components: {
    Treeselect,
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 锻炼分类表格数据
      baseImageUrl: process.env.VUE_APP_BASE_IMAGE_API,
      exerciseCategoryList: [],
      // 锻炼分类树选项
      exerciseCategoryOptions: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        categoryName: null,
        categoryAttribute: null,
        categoryType: null,
        categoryParid: null,
        zebraOrder: null,
        categoryEvent: null,
        categoryUrl: null,
        categoryIcon: null,
        curriculumType: null,
        categoryCmd: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        categoryName: [
          { required: true, message: "类别名称不能为空", trigger: "blur" },
        ],
        categoryAttribute: [
          { required: true, message: "类别属性不能为空", trigger: "blur" },
        ],
        zebraOrder: [
          { required: true, message: "排序不能为空", trigger: "blur" },
        ],
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询锻炼分类列表 */
    getList() {
      this.loading = true;
      listExerciseCategory(this.queryParams).then((response) => {
        this.exerciseCategoryList = this.handleTree(
          response.data,
          "id",
          "categoryParid"
        );
        this.loading = false;
        // console.log("请求：execGetAuxiliaryCategory")
        // this.execGetAuxiliaryCategory();
      });
    },
    /** 转换锻炼分类数据结构 */
    normalizer(node) {
      if (node.children && !node.children.length) {
        delete node.children;
      }
      return {
        id: node.id,
        label: node.categoryName,
        children: node.children,
      };
    },
    /** 查询锻炼分类下拉树结构 */
    getTreeselect() {
      listExerciseCategory().then((response) => {
        this.exerciseCategoryOptions = [];
        const data = { id: 0, categoryName: "顶级节点", children: [] };
        data.children = this.handleTree(response.data, "id", "categoryParid");
        this.exerciseCategoryOptions.push(data);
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
        categoryName: null,
        categoryNameEn: null,
        categoryNameJp: null,
        categoryNameKr: null,
        categoryAttribute: null,
        categoryType: null,
        categoryParid: null,
        zebraOrder: null,
        categoryEvent: null,
        categoryUrl: null,
        categoryIcon: null,
        curriculumType: null,
        categoryCmd: null,
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    /** 新增按钮操作 */
    handleAdd(row) {
      this.reset();
      this.getTreeselect();
      if (row != null && row.id) {
        this.form.categoryParid = row.id;
      } else {
        this.form.categoryParid = 0;
      }
      this.open = true;
      this.title = "添加锻炼分类";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      this.getTreeselect();
      if (row != null) {
        this.form.categoryParid = row.id;
      }
      getExerciseCategory(row.id).then((response) => {
        this.form = response.data;
        this.form.categoryEvent = this.form.categoryEvent + "";
        this.form.categreyType = this.form.categreyType + "";
        this.form.categoryAttribute = this.form.categoryAttribute + "";
        this.open = true;
        this.title = "修改锻炼分类";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateExerciseCategory(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addExerciseCategory(this.form).then((response) => {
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
      this.$modal
        .confirm('是否确认删除锻炼分类为"' + row.categoryName + '"的数据项？')
        .then(function () {
          return delExerciseCategory(row.id);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
  },
};
</script>
