<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="运动类型" prop="motionCategory">
        <el-select
          v-model="queryParamsCurriculum.motionCategory"
          @change="getSelectOption"
          placeholder="请选择运动类型"
          clearable
        >
          <el-option
            v-for="dict in dict.type.gym_motion_category"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="课程" prop="curriculumId">
        <el-select
          v-model="queryParams.curriculumId"
          placeholder="请选择课程"
          clearable
        >
          <el-option
            v-for="cate in selectOption.curriculum"
            :key="cate.id"
            :label="cate.curriculumTitle"
            :value="cate.id"
            clearable
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="动作" prop="movementId">
         <el-cascader
            :options="selectOption.movement"
            v-model="queryMovement"
            clearable
          ></el-cascader>
        <!-- <el-select
          v-model="queryParams.movementId"
          placeholder="请选择动作"
          clearable
        >
          <el-option
            v-for="mont in selectOption.movement"
            :key="mont.id"
            :label="mont.title"
            :value="mont.id"
          ></el-option>
        </el-select> -->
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
        <el-button type="primary" icon="el-icon-search" size="mini"
          >自定义</el-button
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
          v-hasPermi="['gymhall:curriculumAction:add']"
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
          v-hasPermi="['gymhall:curriculumAction:edit']"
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
          v-hasPermi="['gymhall:curriculumAction:remove']"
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
          v-hasPermi="['gymhall:curriculumAction:export']"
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
      :data="curriculumActionList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="课程标题" align="center" prop="curriculumTitle" />
      <el-table-column
        label="动作名称"
        :show-overflow-tooltip="true"
        align="center"
        prop="movementTitle"
      />
      <el-table-column label="组数" align="center" prop="setCount" />
      <el-table-column label="动作次数" align="center" prop="actionCount" />
      <el-table-column label="休息时间(秒)" align="center" prop="sleepTime" />
      <!-- <el-table-column label="运动类别" align="center" prop="motionCategory">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_motion_category"
            :value="scope.row.motionCategory"
          />
        </template>
      </el-table-column> -->
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="练习状态" align="center" prop="studyStatus">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_study_status"
            :value="scope.row.studyStatus"
          />
        </template>
      </el-table-column>
      <el-table-column label="上架状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_shelf_status"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="vip课程" align="center" prop="isVip">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.sys_yes_no" :value="scope.row.isVip" />
        </template>
      </el-table-column>
      <el-table-column label="模式" align="center" prop="categoryId">
      </el-table-column>
      <el-table-column label="辅助模式" align="center" prop="fzCategoryId" />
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
            v-hasPermi="['gymhall:curriculumAction:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:curriculumAction:remove']"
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

    <!-- 添加或修改课程动作对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="运动类型" prop="motionCategory">
          <el-select
            v-model="queryParamsCurriculum.motionCategory"
            @change="getSelectOption"
            placeholder="请选择运动类型"
            clearable
          >
            <el-option
              v-for="dict in dict.type.gym_motion_category"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="课程" prop="curriculumId">
          <el-select
            v-model="form.curriculumId"
            placeholder="请选择课程"
            clearable
          >
            <el-option
              v-for="cate in selectOption.curriculum"
              :key="cate.id"
              :label="cate.curriculumTitle"
              :value="cate.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="动作"
          prop="movementId"
          placeholder="请选择动作"
          clearable
        >
          <el-cascader
            :options="selectOption.movement"
            v-model="setMovement"
            clearable
          ></el-cascader>
        </el-form-item>
        <el-form-item label="封面图">
          <imageUpload v-model="form.cover" />
        </el-form-item>

        <el-form-item label="力量模式" prop="categoryId">
          <el-cascader
            :options="AuxiliaryCategory"
            v-model="categoryIdTest"
            clearable
          ></el-cascader>
        </el-form-item>

        <el-form-item label="辅助模式" prop="fzCategoryId">
          <el-select
            v-model="form.fzCategoryId"
            placeholder="请选择辅助模式"
            clearable
          >
            <el-option
              v-for="cate in Auxiliarymode"
              :key="cate.id"
              :label="cate.label"
              :value="cate.id"
            ></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="组数" prop="setCount">
          <el-input v-model="form.setCount" placeholder="请输入组数" />
        </el-form-item>
        <el-form-item label="动作次数" prop="actionCount">
          <el-input v-model="form.actionCount" placeholder="请输入动作次数" />
        </el-form-item>
        <el-form-item label="休息时间(秒)" prop="sleepTime">
          <el-input v-model="form.sleepTime" placeholder="请输入休息时间(秒)" />
        </el-form-item>
        <el-form-item label="上架状态">
          <el-select
            v-model="form.status"
            placeholder="请选择上架状态"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_shelf_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="VIP" prop="isVip">
          <el-select
            v-model="form.isVip"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.sys_yes_no"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="练习状态">
          <el-select
            v-model="form.studyStatus"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_study_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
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
  listCurriculumAction,
  getCurriculumAction,
  delCurriculumAction,
  addCurriculumAction,
  updateCurriculumAction,
  exportCurriculumAction,
} from "@/api/micowell/curriculumAction";
import { listCurriculum } from "@/api/micowell/curriculum";
import { listMovement } from "@/api/micowell/movement";
import { listExerciseCategory } from "@/api/micowell/exerciseCategory";
export default {
  name: "CurriculumAction",
  dicts: [
    "gym_shelf_status",
    "gym_study_status",
    "sys_yes_no",
    "gym_motion_category",
    "gym_curriculum_type",
  ],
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
      // 课程动作表格数据
      curriculumActionList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        curriculumId: null,
        movementId: null,
      },
      // 查询参数
      queryParamsCurriculum: {},
      dateRangeCurriculum: [],
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        // motionCategory: [
        //   { required: true, message: "请选择运动类型", trigger: "blur" },
        // ],
        curriculumId: [
          { required: true, message: "请选择课程", trigger: "blur" },
        ],
        movementId: [
          { required: true, message: "请选择动作", trigger: "blur" },
        ],
      },
      selectOption: {
        //课程列表
        curriculum: [],
        //动作列表
        movement: [],
      },
      AuxiliaryCategory: [],
      Auxiliarymode: [],
      categoryIdTest: "",
      modeData: [],
      setMovement:[],
      queryMovement:[],
    };
  },

  created() {
    this.getList();
    // this.getSelectOption();
    this.selectExerciseCategory();
  },
  methods: {
    // // 查询锻炼分类
    // getCategiry(){

    // },
    //动态绑定课程
    getSelectOption() {
      listCurriculum(
        this.addDateRange(this.queryParamsCurriculum, this.dateRangeCurriculum)
      ).then((response) => {
        this.selectOption.curriculum = response.rows;
        // console.log(this.selectOption.curriculum);
      });
      console.log();
      listMovement(
        // this.addDateRange(this.queryParamsCurriculum, this.dateRangeCurriculum)
        {motionCategory: this.addDateRange(this.queryParamsCurriculum, this.dateRangeCurriculum).motionCategory, status: "0"}
      ).then((response) => {
        this.selectOption.movement = response.rows;

        // console.log(this.selectOption.movement);
        let movement = this.selectOption.movement;
        let movementValur = [];
        this.dict.type.gym_curriculum_type.forEach((item) => {
          let pantType = {
            label: item.label,
            children: [],
          };
          movement.forEach((item2) => {
            if (item.value == item2.physicalPosition) {
              let curriculumType = {
                label: item2.title,
                value: item2.id,
              };
              pantType.children.push(curriculumType);
            }
          });
          movementValur.push(pantType);
        });
        movement = [];
        this.selectOption.movement = movementValur;
      });
    },
    selectExerciseCategory() {
      listExerciseCategory({}).then((response) => {
        this.modeData = response.data;
        this.AuxiliaryCategory = response.data;
        let modelArrt = [];
        this.AuxiliaryCategory.forEach((item) => {
          let filterArr = { label: "", children: [] };
          if (item.categoryParid != 1052) {
            if (
              item.categoryParid == 0 ||
              item.categoryParid == "" ||
              item.categoryParid == null
            ) {
              filterArr.label = item.categoryName;
              this.AuxiliaryCategory.forEach((item2) => {
                let filterArr2 = { value: "", label: "" };
                if (item2.categoryParid == item.id) {
                  filterArr2.value = item2.id;
                  filterArr2.label = item2.categoryName;
                  filterArr.children.push(filterArr2);
                }
              });
              modelArrt.push(filterArr);
            }
          } else {
            let mopdel = { id: "", label: "" };
            mopdel.id = item.id;
            mopdel.label = item.categoryName;
            this.Auxiliarymode.push(mopdel);
          }
        });

        this.AuxiliaryCategory = modelArrt;
      });
    },
    /** 查询课程动作列表 */
    getList() {
      this.loading = true;
      listCurriculumAction(this.queryParams).then((response) => {
        this.curriculumActionList = response.rows;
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
        curriculumId: null,
        movementId: null,
        cover: null,
        setCount: null,
        actionCount: null,
        status: "0",
        isVip: null,
        sleepTime: null,
        createTime: null,
        studyStatus: "0",
        updateTime: null,
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.movementId = this.queryMovement[1];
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
      this.selectOption.curriculum = null
      this.categoryIdTest = null
      this.setMovement = []
      this.queryParamsCurriculum.motionCategory = null
      this.reset();
      this.open = true;
      this.title = "添加课程动作";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.queryParamsCurriculum.motionCategory = row.motionCategory;
      this.getSelectOption();
      let arr = [];
      this.modeData.forEach((item) => {
        if (item.id == row.categoryId) {
          arr.push(undefined);
          arr.push(item.id);
        }
      });
      this.setMovement[0] = undefined;
      this.setMovement[1] = row.movementId;
      this.categoryIdTest = arr;
      this.reset();
      const id = row.id || this.ids;
      getCurriculumAction(id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改课程动作";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.form.movementId = this.setMovement[1];
      this.form.categoryId =
        this.categoryIdTest[this.categoryIdTest.length - 1];
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateCurriculumAction(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addCurriculumAction(this.form).then((response) => {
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
        .confirm('是否确认删除课程动作编号为"' + ids + '"的数据项？')
        .then(function () {
          return delCurriculumAction(ids);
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
        .confirm("是否确认导出所有课程动作数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportCurriculumAction(queryParams);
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
