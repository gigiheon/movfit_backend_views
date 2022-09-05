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
          v-model="queryParams.motionCategory"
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
      <el-form-item label="课程类型">
          <el-select v-model="queryParams.curriculumType" placeholder="请选择课程类型">
            <el-option label="普通课程" value="0"></el-option>
            <el-option label="计划课程" value="1"></el-option>
          </el-select>
        </el-form-item>
      <el-form-item label="创建用户" prop="createUser">
        <el-input
          v-model="queryParams.createUser"
          placeholder="请输入用户id"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="条件" prop="basicConditions">
        <el-input
          v-model="queryParams.basicConditions"
          placeholder="请输入条件"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="锻炼部位" prop="physicalPosition">
        <el-select
          v-model="queryParams.physicalPosition"
          placeholder="请选择锻炼部位"
          clearable
        >
          <el-option
            v-for="dict in dict.type.gym_curriculum_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="VIP" prop="isVip">
        <el-select
          v-model="queryParams.isVip"
          placeholder="请选择VIP"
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
      <el-form-item label="上架状态" prop="curriculumStatus">
        <el-select
          v-model="queryParams.curriculumStatus"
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
      <el-form-item label="创建时间" prop="createTime">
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
      <el-form-item label="难度等级" prop="clevel">
        <el-select
          v-model="queryParams.clevel"
          placeholder="请选择难度等级"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_difficulty_level"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="公or私" prop="ctype">
        <el-select
          v-model="queryParams.ctype"
          placeholder="请选择公共or私有"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_public_private"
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
          v-hasPermi="['gymhall:curriculum:add']"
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
          v-hasPermi="['gymhall:curriculum:edit']"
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
          v-hasPermi="['gymhall:curriculum:remove']"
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
          v-hasPermi="['gymhall:curriculum:export']"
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
      :data="curriculumList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="id" align="center" prop="id" /> -->
      <el-table-column label="公or私" align="center" prop="ctype">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_public_private"
            :value="scope.row.ctype"
          />
        </template>
      </el-table-column>
      <el-table-column label="运动类型" align="center" prop="motionCategory">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_motion_category"
            :value="scope.row.motionCategory"
          />
        </template>
      </el-table-column>
      <!-- <el-table-column label="创建用户" align="center" prop="createUser" /> -->
      <el-table-column label="课程名称" align="center" prop="curriculumTitle" />
      <el-table-column
        label="锻炼部位"
        align="center"
        prop="physicalPosition"
      />
      <el-table-column
        label="辅助锻炼"
        align="center"
        prop="auxiliaryExercise"
      />
      <el-table-column
        :show-overflow-tooltip="true"
        label="课程描述"
        align="center"
        prop="curriculumContent"
      />
      <el-table-column label="课程封面图" align="center" prop="curriculumCover">
        <template slot-scope="scope">
          <el-popover placement="top-start" trigger="click">
            <!--trigger属性值：hover、click、focus 和 manual-->
            <a
              :href="baseImageUrl + scope.row.curriculumCover"
              target="_blank"
              title="查看最大化图片"
            >
              <img
                :src="baseImageUrl + scope.row.curriculumCover"
                style="width: 300px; height: 300px"
              />
            </a>
            <img
              slot="reference"
              :src="baseImageUrl + scope.row.curriculumCover"
              style="width: 50px; height: 50px; cursor: pointer"
            />
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="时长" align="center" prop="duration" />
      <el-table-column label="消耗能量" align="center" prop="calorie" />
      <el-table-column label="条件" align="center" prop="basicConditions" />

      <el-table-column label="统计会员" align="center" prop="customerCount" />
      <el-table-column label="VIP" align="center" prop="isVip">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.sys_yes_no" :value="scope.row.isVip" />
        </template>
      </el-table-column>
      <el-table-column label="上架状态" align="center" prop="curriculumStatus">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_shelf_status"
            :value="scope.row.curriculumStatus"
          />
        </template>
      </el-table-column>
      <el-table-column label="难度等级" align="center" prop="clevel">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_difficulty_level"
            :value="scope.row.clevel"
          />
        </template>
      </el-table-column>
      <el-table-column label="练习总人数" align="center" prop="studyNum" />
      <el-table-column label="排序" align="center" prop="sort" />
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
            v-hasPermi="['gymhall:curriculum:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:curriculum:remove']"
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

    <!-- 添加或修改课程对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="运动类型" prop="motionCategory">
          <el-select
            v-model="form.motionCategory"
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
        <el-form-item label="课程类型">
          <el-select v-model="form.curriculumType" placeholder="请选择课程类型">
            <el-option label="普通课程" value="0"></el-option>
            <el-option label="计划课程" value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="课程名称" prop="curriculumTitle">
          <el-input
            v-model="form.curriculumTitle"
            placeholder="请输入课程名称"
          />
        </el-form-item>
        <el-form-item label="课程英文名称" prop="curriculumTitleEn">
          <el-input
            v-model="form.curriculumTitleEn"
            placeholder="请输入课程名称"
          />
        </el-form-item>
        <el-form-item label="课程描述">
          <el-input
            v-model="form.curriculumContent"
            placeholder="请输入课程描述"
          />
        </el-form-item>
        <el-form-item label="课程英文描述">
          <el-input
            v-model="form.curriculumContentEn"
            placeholder="请输入课程描述"
          />
        </el-form-item>

        <!-- <el-form-item label="锻炼部位" prop="physicalPosition">
          <el-select
            v-model="form.physicalPosition"
            placeholder="请选择锻炼部位"
            clearable
          >
            <el-option
              v-for="dict in dict.type.gym_curriculum_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item> -->
        <el-form-item label="课程封面图" prop="curriculumCover">
          <imageUpload v-model="form.curriculumCover" :limit="1" />
          <!-- physical_position -->
        </el-form-item>
        <el-form-item label="时长" prop="duration">
          <el-input v-model="form.duration" placeholder="请输入时长" />
        </el-form-item>
        <el-form-item label="消耗能量" prop="calorie">
          <el-input v-model="form.calorie" placeholder="请输入消耗能量" />
        </el-form-item>
        <el-form-item label="条件" prop="basicConditions">
          <el-input v-model="form.basicConditions" placeholder="请输入条件" />
        </el-form-item>
        <el-form-item label="VIP">
          <el-select
            v-model="form.isVip"
            placeholder="请选择VIP"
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
        <el-form-item label="上架状态">
          <el-select
            v-model="form.curriculumStatus"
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

        <el-form-item label="难度等级" prop="clevel">
          <el-select
            v-model="form.clevel"
            clearable
            placeholder="请选择难度等级"
          >
            <el-option
              v-for="dict in dict.type.gym_difficulty_level"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="公or私" prop="ctype">
          <el-select
            v-model="form.ctype"
            clearable
            placeholder="请选择公共or私有"
          >
            <el-option
              v-for="dict in dict.type.gym_public_private"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input v-model="form.sort" placeholder="请输入排序" />
        </el-form-item>
        <el-form-item label="课程介绍" prop="introduce">
          <el-input v-model="form.introduce" placeholder="请输入课程介绍" />
        </el-form-item>
        <el-form-item label="课程英文介绍" prop="introduceEn">
          <el-input
            v-model="form.introduceEn"
            placeholder="请输入课程英文介绍"
          />
        </el-form-item>
        <el-form-item label="适用人群" prop="applicablePeople">
          <el-input
            v-model="form.applicablePeople"
            placeholder="请输入适用人群"
          />
        </el-form-item>
        <el-form-item label="英文适用人群" prop="applicablePeopleEn">
          <el-input
            v-model="form.applicablePeopleEn"
            placeholder="请输入英文适用人群"
          />
        </el-form-item>
        <el-form-item label="练前准备" prop="movementPreparation">
          <el-input
            v-model="form.movementPreparation"
            placeholder="请输入练前准备"
          />
        </el-form-item>
        <el-form-item label="英文练前准备" prop="movementPreparationEn">
          <el-input
            v-model="form.movementPreparationEn"
            placeholder="请输入英文练前准备"
          />
        </el-form-item>
        <el-form-item label="禁忌人群" prop="tabooCrowd">
          <el-input v-model="form.tabooCrowd" placeholder="请输入禁忌人群" />
        </el-form-item>
        <el-form-item label="英文禁忌人群" prop="tabooCrowdEn">
          <el-input
            v-model="form.tabooCrowdEn"
            placeholder="请输入英文禁忌人群"
          />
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
  listCurriculum,
  getCurriculum,
  delCurriculum,
  addCurriculum,
  updateCurriculum,
  exportCurriculum,
} from "@/api/micowell/curriculum";
// import {listExerciseCategory} from "@/api/micowell/exerciseCategory";
export default {
  name: "Curriculum",
  dicts: [
    "sys_yes_no",
    "gym_shelf_status",
    "gym_public_private",
    "gym_difficulty_level",
    "gym_curriculum_type",
    "gym_motion_category",
  ],
  data() {
    return {
      baseImageUrl: process.env.VUE_APP_BASE_IMAGE_API,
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
      // 课程表格数据
      curriculumList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        motionCategory: null,
        createUser: null,
        curriculumType: null,
        curriculumTitle: null,
        curriculumContent: null,
        curriculumCover: null,
        duration: null,
        calorie: null,
        basicConditions: null,
        isVip: null,
        customerCount: null,
        curriculumStatus: null,
        physicalPosition: null,
        auxiliaryExercise: null,
        clevel: null,
        ctype: null,
        sort: null,
        studyNum: null,
        studyStatus: null,
        introduce: null,
        applicablePeople: null,
        movementPreparation: null,
        tabooCrowd: null,
        type: null,
        showType: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        motionCategory: [
          { required: true, message: "请选择运动类型", trigger: "blur" },
        ],
        curriculumTitle: [
          { required: true, message: "请输入课程标题", trigger: "blur" },
        ],
        curriculumContent: [
          { required: true, message: "请输入课程描述", trigger: "blur" },
        ],
        physicalPosition: [
          { required: true, message: "请选择锻炼部位", trigger: "blur" },
        ],
        // weekList: [
        //   { required: true, message: "请选择课程周期", trigger: "blur" },
        // ],
        curriculumType: [
          { required: true, message: "请选择课程类型", trigger: "blur" },
        ],
      },
      dateRange: [],
      AuxiliaryCategory: [],
      SelectCateParId: [],
    };
  },
  created() {
    this.getList();
  },
  methods: {
    // IsSelectCateParId(){
    //   this.SelectCateParId = []
    //   for (var i = 0;i < this.AuxiliaryCategory.length;i++) {
    //     if(this.AuxiliaryCategory[i].categoryParid == this.form.categoryIdTest){
    //       this.SelectCateParId.push(this.AuxiliaryCategory[i]);
    //     }
    //   }
    // },
    /** 查询课程列表 */
    getList() {
      this.loading = true;
      listCurriculum(this.addDateRange(this.queryParams, this.dateRange)).then(
        (response) => {
          this.curriculumList = response.rows;
          this.total = response.total;
          this.loading = false;
        }
      );
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.planOpen = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        motionCategory: null,
        createUser: null,
        curriculumType: null,
        curriculumTitle: null,
        curriculumTitleEn: null,
        curriculumContent: null,
        curriculumContentEn: null,
        curriculumCover: null,
        duration: null,
        calorie: null,
        basicConditions: null,
        isVip: null,
        customerCount: null,
        curriculumStatus: "0",
        physicalPosition: null,
        auxiliaryExercise: null,
        clevel: null,
        ctype: null,
        sort: null,
        studyNum: null,
        studyStatus: null,
        createTime: null,
        updateTime: null,
        introduce: null,
        introduceEn: null,
        applicablePeople: null,
        applicablePeopleEn: null,
        movementPreparation: null,
        movementPreparationEn: null,
        tabooCrowd: null,
        tabooCrowdEn: null,
        type: null,
        showType: null
      };
      this.resetForm("form");
    },
    // 查询锻炼分类
    // getCategiry(){
    //     listExerciseCategory({}).then(response =>{
    //       this.AuxiliaryCategory = response.datas
    //       // console.log(this.AuxiliaryCategory);
    //     })
    // },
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
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加课程";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getCurriculum(id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改课程";
      });
    },
     
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          console.log("from",this.form);
          if (this.form.id != null) {
              updateCurriculum(this.form).then((response) => {
                this.$modal.msgSuccess("修改成功");
                this.open = false;
                this.getList();
              });
          } else {
              addCurriculum(this.form).then((response) => {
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
        .confirm('是否确认删除课程编号为"' + ids + '"的数据项？')
        .then(function () {
          return delCurriculum(ids);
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
        .confirm("是否确认导出所有课程数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportCurriculum(queryParams);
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
