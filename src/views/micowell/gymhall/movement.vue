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
      <el-form-item label="锻炼部位" prop="physicalPosition">
        <el-select
          v-model="queryParams.physicalPosition"
          placeholder="请选择锻炼部位"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_curriculum_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="标题" prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入标题"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="上架状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择"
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
          v-model="queryParams.isVip"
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
      <!-- <el-form-item label="创建时间" prop="createTime">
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
      </el-form-item> -->
      <!-- <el-form-item label="辅助锻炼部位" prop="queryGroup" label-width="100">
         <el-select
            v-model="queryGroup"
            multiple
            collapse-tags
            style="margin-left: 20px"
            placeholder="请选择"
          >
            <el-option
              v-for="dict in dict.type.gym_curriculum_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            >
            </el-option>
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
          v-hasPermi="['gymhall:movement:add']"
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
          v-hasPermi="['gymhall:movement:edit']"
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
          v-hasPermi="['gymhall:movement:remove']"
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
          v-hasPermi="['gymhall:movement:export']"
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
      :data="movementList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="id" align="center" prop="id" /> -->
      <el-table-column label="运动类型" align="center" prop="motionCategory">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_motion_category"
            :value="scope.row.motionCategory"
          />
        </template>
      </el-table-column>
      <el-table-column label="锻炼部位" align="center" prop="physicalPosition">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_curriculum_type"
            :value="scope.row.physicalPosition"
          />
        </template>
      </el-table-column>
      <el-table-column
        label="辅助锻炼"
        align="center"
        prop="auxiliaryExercise"
      />
      <el-table-column label="标题" align="center" prop="title" />
      <el-table-column label="卡路里" align="center" prop="calorie" />
      <el-table-column label="封面图" align="center" prop="cover">
        <template slot-scope="scope">
          <el-popover placement="top-start" trigger="click">
            <!--trigger属性值：hover、click、focus 和 manual-->
            <a
              :href="baseImageUrl + scope.row.cover"
              target="_blank"
              title="查看最大化图片"
            >
              <img
                :src="baseImageUrl + scope.row.cover"
                style="width: 300px; height: 300px"
              />
            </a>
            <img
              slot="reference"
              :src="baseImageUrl + scope.row.cover"
              style="width: 50px; height: 50px; cursor: pointer"
            />
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="视频" align="center" prop="url">
        <template slot-scope="scope">
          <el-link
            :href="baseImageUrl + scope.row.url"
            :underline="false"
            target="_blank"
          >
            <span class="el-icon-video-camera"> 观看 </span>
          </el-link>
        </template>
      </el-table-column>
      <el-table-column label="时长(秒)" align="center" prop="duration" />
      <el-table-column
        label="介绍"
        :show-overflow-tooltip="true"
        align="center"
        prop="introduce"
      />
      <el-table-column
        label="益处"
        :show-overflow-tooltip="true"
        align="center"
        prop="benefit"
      />
      <el-table-column label="图标" align="center" prop="positionCover">
        <template slot-scope="scope">
          <el-popover placement="top-start" trigger="click">
            <!--trigger属性值：hover、click、focus 和 manual-->
            <a
              :href="baseImageUrl + scope.row.positionCover"
              target="_blank"
              title="查看最大化图片"
            >
              <img
                :src="baseImageUrl + scope.row.positionCover"
                style="width: 300px; height: 300px"
              />
            </a>
            <img
              slot="reference"
              :src="baseImageUrl + scope.row.positionCover"
              style="width: 50px; height: 50px; cursor: pointer"
            />
          </el-popover>
        </template>
      </el-table-column>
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
      <el-table-column label="上架状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_shelf_status"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="VIP" align="center" prop="isVip">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.sys_yes_no" :value="scope.row.isVip" />
        </template>
      </el-table-column>
      <el-table-column label="展示给前端" align="center" prop="showMove">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.gym_show" :value="scope.row.showMove" />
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
            v-hasPermi="['gymhall:movement:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:movement:remove']"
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

    <!-- 添加或修改运动视频对话框 -->
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="600px"
      append-to-body
      :close-on-click-modal="false"
    >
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

        <el-form-item label="锻炼部位" prop="physicalPosition">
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
        </el-form-item>
        <el-form-item label="辅助锻炼" prop="auxiliaryExercise">
          <el-select
            v-model="form.auxiliaryExercise"
            multiple
            collapse-tags
            placeholder="请选择"
          >
            <el-option
              v-for="dict in dict.type.gym_curriculum_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="英文标题" prop="titleEn">
          <el-input v-model="form.titleEn" placeholder="请输入英文标题" />
        </el-form-item>
        <el-form-item label="日文标题" prop="titleJp">
          <el-input v-model="form.titleJp" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="韩文标题" prop="titleKr">
          <el-input v-model="form.titleKr" placeholder="请输入标题" />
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
        <el-form-item label="封面视频">
          <videoUpload v-model="form.urlFace" />
        </el-form-item>
        <el-form-item label="英文封面视频">
          <videoUpload v-model="form.urlFaceEn" />
        </el-form-item>
         <el-form-item label="日文封面视频">
          <videoUpload v-model="form.urlFaceJp" />
        </el-form-item>
         <el-form-item label="韩文封面视频">
          <videoUpload v-model="form.urlFaceKr" />
        </el-form-item>
        <el-form-item label="介绍" prop="introduce">
          <el-input
            type="textarea"
            :rows="5"
            v-model="form.introduce"
            placeholder="请输入介绍"
          />
        </el-form-item>
        <el-form-item label="英文介绍" prop="introduceEn">
          <el-input
            type="textarea"
            :rows="5"
            v-model="form.introduceEn"
            placeholder="请输入英文介绍"
          />
        </el-form-item>
        <el-form-item label="日文介绍" prop="introduceJp">
          <el-input
            type="textarea"
            :rows="5"
            v-model="form.introduceJp"
            placeholder="请输入介绍"
          />
        </el-form-item>
        <el-form-item label="韩文介绍" prop="introduceKr">
          <el-input
            type="textarea"
            :rows="5"
            v-model="form.introduceKr"
            placeholder="请输入英文介绍"
          />
        </el-form-item>
        <el-form-item label="条件" prop="basicConditions">
          <el-input v-model="form.basicConditions" placeholder="请输入条件" />
        </el-form-item>
        <el-form-item label="时长(秒)" prop="duration">
          <el-input v-model="form.duration" placeholder="请输入时长" />
        </el-form-item>
        <el-form-item label="益处" prop="benefit">
          <el-input
            type="textarea"
            v-model="form.benefit"
            :rows="4"
            placeholder="请输入益处"
          />
        </el-form-item>
        <el-form-item label="英文益处" prop="benefitEn">
          <el-input
            type="textarea"
            v-model="form.benefitEn"
            :rows="4"
            placeholder="请输入英文益处"
          />
        </el-form-item>
        <el-form-item label="日文益处" prop="benefitJp">
          <el-input
            type="textarea"
            v-model="form.benefitJp"
            :rows="4"
            placeholder="请输入益处"
          />
        </el-form-item>
        <el-form-item label="韩文益处" prop="benefitKr">
          <el-input
            type="textarea"
            v-model="form.benefitKr"
            :rows="4"
            placeholder="请输入益处"
          />
        </el-form-item>
        <el-form-item label="卡路里" prop="calorie">
          <el-input
            type="text"
            v-model="form.calorie"
            :rows="4"
            placeholder="请输入卡路里"
          />
        </el-form-item>
        <el-form-item label="图标" prop="positionCover">
          <imageUpload v-model="form.positionCover" :limit="1" />
        </el-form-item>
        <el-form-item label="图像" prop="svg">
          <el-input
            v-model="form.svg"
            placeholder="请输入图像部位显示svg内容"
          />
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
        <el-form-item label="展示给前端" prop="showMove">
          <el-select
            v-model="form.showMove"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_show"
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
  listMovement,
  getMovement,
  delMovement,
  addMovement,
  updateMovement,
  exportMovement
} from "@/api/micowell/movement";

export default {
  name: "Movement",
  dicts: [
    "gym_shelf_status",
    "sys_yes_no",
    "gym_show",
    "gym_curriculum_type",
    "gym_motion_category",
  ],
  data() {
    return {
      // 遮罩层
      loading: true,
      // 导出遮罩层
      exportLoading: false,
      baseImageUrl: process.env.VUE_APP_BASE_IMAGE_API,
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
      // 运动视频表格数据
      movementList: [],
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
        motionCategory: null,
        title: null,
        status: null,
        isVip: null,
        createTime: null
      },
      auxiliaryExercise: [],
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        motionCategory: [
          { required: true, message: "请选择运动类型", trigger: "blur" }
        ],
        physicalPosition: [
          { required: true, message: "请选择锻炼部位", trigger: "blur" }
        ],
        title: [{ required: true, message: "请输入动作标题", trigger: "blur" }],
        titleEn: [{ required: true, message: "请输入动作英文标题", trigger: "blur" }],
        introduce: [
          { required: true, message: "请输入动作介绍", trigger: "blur" }
        ],
        introduceEn: [
          { required: true, message: "请输入动作英文介绍", trigger: "blur" }
        ],
        duration: [
          { required: true, message: "请输入动作时长", trigger: "blur" }
        ],
        calorie: [
          { required: true, message: "请输入卡路里", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询运动视频列表 */
    getList() {
      var baseUrl = process.env.VUE_APP_BASE_API;
      console.log(baseUrl);
      console.log(this.baseImageUrl);
      console.log(process.env.VUE_APP_BASE_IMAGE_API);
      // console.log(this.queryGroup);
      // this.queryParams.auxiliaryExercise = this.choseArrOrString({'code':0,'value':this.queryGroup});
      this.loading = true;
      listMovement(this.addDateRange(this.queryParams, this.dateRange)).then(
        (response) => {
          this.movementList = response.rows;
          this.total = response.total;
          this.loading = false;
        }
      );
    },
    choseArrOrString(data) {
      console.log(data);
      //把数组转化为逗号连接的字符串 把逗号连接的字符串转化为数组
      if (data != null  &&  data.value != undefined &&  data.value != null && data.value != '') {
        if (data.code == 0) {
          let str = "";
          data.value.forEach((item) => {
            str = str + item + ",";
          });
          str = str.substr(0, str.length - 1);
          console.log(str);
          return str;
        }
        if (data.code == 1) {
          let arr = [];
          arr = data.value.split(",");
          console.log(arr);
          return arr;
        }
      }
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
        cover: null,
        url: null,
        urlFace: null,
        urlFaceEn: null,
        urlFaceJp: null,
        urlFaceKr: null,
        urlEn: null,
        urlJp: null,
        urlKr: null,
        introduce: null,
        introduceEn: null,
        introduceJp: null,
        introduceKr: null,
        duration: null,
        benefit: null,
        benefitEn: null,
        benefitJp: null,
        benefitKr: null,
        status: "0",
        isVip: null,
        basicConditions: null,
        createTime: null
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
      this.dateRange = [];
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
      this.title = "添加运动视频";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getMovement(id).then((response) => {
        this.form = response.data;
        this.form.auxiliaryExercise = this.choseArrOrString({
        code: 1,
        value: row.auxiliaryExercise,
      });
        this.open = true;
        this.title = "修改运动视频";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.form.auxiliaryExercise = this.choseArrOrString({
        code: 0,
        value: this.form.auxiliaryExercise,
      });
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateMovement(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addMovement(this.form).then((response) => {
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
        .confirm('是否确认删除运动视频编号为"' + ids + '"的数据项？')
        .then(function () {
          return delMovement(ids);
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
        .confirm("是否确认导出所有运动视频数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportMovement(queryParams);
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