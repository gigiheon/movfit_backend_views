<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="类型" prop="banner_attribute">
        <el-select
          v-model="queryParams.bannerAttribute"
          placeholder="请选择"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_video_or_picture"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="在线状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_common_status"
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
          v-hasPermi="['gymhall:banner:add']"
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
          v-hasPermi="['gymhall:banner:edit']"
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
          v-hasPermi="['gymhall:banner:remove']"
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
          v-hasPermi="['gymhall:banner:export']"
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
      :data="bannerList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="0视频 1图片" align="center" prop="bannerAttribute" />
      <el-table-column label="banner图片" align="center" prop="cover">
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
      <el-table-column label="排序" align="center" prop="sort" />
      <el-table-column label="在线状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_common_status"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="地址" align="center" prop="url">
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
      <el-table-column label="放置位置" align="center" prop="position">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_display_location"
            :value="scope.row.position"
          />
        </template>
      </el-table-column>
      <!-- <el-table-column label="1.第三方链接  2.导航图 3，开发中" align="center" prop="type" /> -->
      <!-- <el-table-column label="" align="center" prop="bannerAttribute" /> -->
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
            v-hasPermi="['gymhall:banner:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:banner:remove']"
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

    <!-- 添加或修改App主题对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="封面图" prop="cover">
          <imageUpload v-model="form.cover" :limit="1" />
        </el-form-item>
        <el-form-item label="类型" prop="bannerAttribute">
            <el-select
          v-model="form.bannerAttribute"
          placeholder="请选择"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_video_or_picture"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input v-model="form.sort" placeholder="请输入排序" />
        </el-form-item>
        <el-form-item label="在线状态">
          <el-select
          v-model="form.status"
          placeholder="请选择"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_common_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value * 1"
          />
        </el-select>
        </el-form-item>
        <el-form-item label="上传文件" prop="type">
          <videoUpload v-model="form.url" />
        </el-form-item>
        <el-form-item label="放置位置" prop="position">
          <el-select
            v-model="form.position"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_display_location"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value  * 1"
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
  listBanner,
  getBanner,
  delBanner,
  addBanner,
  updateBanner,
  exportBanner,
} from "@/api/micowell/banner";

export default {
  name: "Banner",
  dicts: ["gym_common_status", "gym_video_or_picture", "gym_display_location"],
  data() {
    return {
      isShowUpdate: true,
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
      // App主题表格数据
      bannerList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        cover: null,
        sort: null,
        status: null,
        url: null,
        position: null,
        type: null,
        bannerAttribute: null,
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
    /** 查询App主题列表 */
    getList() {
      this.loading = true;
      listBanner(this.queryParams).then((response) => {
        this.bannerList = response.rows;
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
        cover: null,
        sort: null,
        status: 0,
        url: null,
        position: null,
        type: null,
        bannerAttribute: null,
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
      this.title = "添加App主题";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getBanner(id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改App主题";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateBanner(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addBanner(this.form).then((response) => {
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
        .confirm('是否确认删除App主题编号为"' + ids + '"的数据项？')
        .then(function () {
          return delBanner(ids);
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
        .confirm("是否确认导出所有App主题数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportBanner(queryParams);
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
